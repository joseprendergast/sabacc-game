import { useState, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import StarField from "./StarField";
import SabaccCard, { type SabaccCardData, type CardSuit, type CardValue } from "./SabaccCard";
import PlayerArea, { type Player } from "./PlayerArea";
import BettingControls, { type GamePhase } from "./BettingControls";
import GameHUD from "./GameHUD";
import ChipStack from "./ChipStack";
import SabaccShiftOverlay from "./SabaccShiftOverlay";
import WinnerModal from "./WinnerModal";
import RulesModal from "./RulesModal";

const SUITS: CardSuit[] = ["circle", "square", "triangle"];
const VALUES: CardValue[] = [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function createDeck(): SabaccCardData[] {
  const deck: SabaccCardData[] = [];
  let id = 0;
  
  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({ id: `card-${id++}`, suit, value });
      if (value === 0) {
        deck.push({ id: `card-${id++}`, suit, value });
      }
    }
  }
  
  return shuffleDeck(deck);
}

function shuffleDeck(deck: SabaccCardData[]): SabaccCardData[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function calculateHandTotal(hand: SabaccCardData[]): number {
  return hand.reduce((sum, card) => sum + card.value, 0);
}

function hasPureSabacc(hand: SabaccCardData[]): boolean {
  if (calculateHandTotal(hand) !== 0) return false;
  const values = hand.map(c => c.value as number);
  return values.some((v, i) => values.indexOf(-v) !== i && values.indexOf(-v) !== -1);
}

function getHandRanking(hand: SabaccCardData[]): { rank: number; name: string } {
  const total = calculateHandTotal(hand);
  
  if (Math.abs(total) > 23) {
    return { rank: 999, name: "Bombed Out!" };
  }
  
  if (total === 0 && hasPureSabacc(hand)) {
    return { rank: 0, name: "Pure Sabacc!" };
  }
  
  if (total === 0) {
    return { rank: 1, name: "Sabacc!" };
  }
  
  return { rank: Math.abs(total) + 10, name: `Nulrhek (${total > 0 ? '+' : ''}${total})` };
}

const AI_NAMES = ["Lando", "Qi'ra", "Tobias"];

interface GameState {
  players: Player[];
  deck: SabaccCardData[];
  junkPile: SabaccCardData[];
  handPot: number;
  sabaccPot: number;
  currentPlayerIndex: number;
  round: number;
  phase: GamePhase;
  bettingRound: number;
  currentBet: number;
  lastRaiseIndex: number;
}

export default function SabaccGame() {
  const [gameState, setGameState] = useState<GameState>(() => initializeGame());
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isShifting, setIsShifting] = useState(false);
  const [shiftWarning, setShiftWarning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showWinner, setShowWinner] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [winnerHandType, setWinnerHandType] = useState("");

  function initializeGame(): GameState {
    const deck = createDeck();
    const players: Player[] = [
      {
        id: "player",
        name: "You",
        credits: 1000,
        currentBet: 0,
        hand: [],
        isActive: true,
        isFolded: false,
        isDealer: true,
        isHuman: true,
      },
      ...AI_NAMES.map((name, i) => ({
        id: `ai-${i}`,
        name,
        credits: 1000,
        currentBet: 0,
        hand: [],
        isActive: false,
        isFolded: false,
        isDealer: false,
        isHuman: false,
      })),
    ];

    const newDeck = [...deck];
    players.forEach(player => {
      player.hand = [newDeck.pop()!, newDeck.pop()!];
      player.credits -= 3;
    });

    return {
      players,
      deck: newDeck,
      junkPile: [],
      handPot: players.length * 1,
      sabaccPot: players.length * 2,
      currentPlayerIndex: 0,
      round: 1,
      phase: "betting",
      bettingRound: 1,
      currentBet: 0,
      lastRaiseIndex: 0,
    };
  }

  const activePlayers = gameState.players.filter(p => !p.isFolded);
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const humanPlayer = gameState.players.find(p => p.isHuman)!;

  const nextPlayer = useCallback(() => {
    setGameState(prev => {
      let nextIndex = (prev.currentPlayerIndex + 1) % prev.players.length;
      while (prev.players[nextIndex].isFolded && nextIndex !== prev.currentPlayerIndex) {
        nextIndex = (nextIndex + 1) % prev.players.length;
      }
      
      const updatedPlayers = prev.players.map((p, i) => ({
        ...p,
        isActive: i === nextIndex,
      }));

      return { ...prev, currentPlayerIndex: nextIndex, players: updatedPlayers };
    });
  }, []);

  const handleFold = useCallback(() => {
    setGameState(prev => {
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex ? { ...p, isFolded: true, isActive: false } : p
      );
      return { ...prev, players: updatedPlayers };
    });
    nextPlayer();
  }, [nextPlayer]);

  const handleCall = useCallback(() => {
    setGameState(prev => {
      const player = prev.players[prev.currentPlayerIndex];
      const callAmount = prev.currentBet - player.currentBet;
      
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex 
          ? { ...p, credits: p.credits - callAmount, currentBet: prev.currentBet }
          : p
      );
      
      return {
        ...prev,
        players: updatedPlayers,
        handPot: prev.handPot + callAmount,
      };
    });
    nextPlayer();
  }, [nextPlayer]);

  const handleRaise = useCallback((amount: number) => {
    setGameState(prev => {
      const player = prev.players[prev.currentPlayerIndex];
      const totalBet = prev.currentBet + amount;
      const betDiff = totalBet - player.currentBet;
      
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex
          ? { ...p, credits: p.credits - betDiff, currentBet: totalBet }
          : p
      );
      
      return {
        ...prev,
        players: updatedPlayers,
        handPot: prev.handPot + betDiff,
        currentBet: totalBet,
        lastRaiseIndex: prev.currentPlayerIndex,
      };
    });
    nextPlayer();
  }, [nextPlayer]);

  const handleCheck = useCallback(() => {
    nextPlayer();
  }, [nextPlayer]);

  const handleDraw = useCallback(() => {
    setGameState(prev => {
      if (prev.deck.length === 0) return prev;
      
      const newCard = prev.deck[prev.deck.length - 1];
      const newDeck = prev.deck.slice(0, -1);
      
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex
          ? { ...p, hand: [...p.hand, newCard] }
          : p
      );
      
      return { ...prev, players: updatedPlayers, deck: newDeck };
    });
    nextPlayer();
  }, [nextPlayer]);

  const handleDiscard = useCallback(() => {
    if (!selectedCardId) return;
    
    setGameState(prev => {
      const player = prev.players[prev.currentPlayerIndex];
      const discardedCard = player.hand.find(c => c.id === selectedCardId);
      if (!discardedCard) return prev;
      
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex
          ? { ...p, hand: p.hand.filter(c => c.id !== selectedCardId) }
          : p
      );
      
      return {
        ...prev,
        players: updatedPlayers,
        junkPile: [...prev.junkPile, discardedCard],
      };
    });
    setSelectedCardId(null);
    nextPlayer();
  }, [selectedCardId, nextPlayer]);

  const handleStand = useCallback(() => {
    nextPlayer();
  }, [nextPlayer]);

  const triggerSabaccShift = useCallback(() => {
    setIsShifting(true);
    setShiftWarning(false);
    
    setGameState(prev => {
      const newDeck = createDeck();
      let deckIndex = 0;
      
      const updatedPlayers = prev.players.map(player => {
        if (player.isFolded) return player;
        
        const newHand = player.hand.map(card => {
          if (Math.random() < 0.3) {
            return { ...newDeck[deckIndex++], id: card.id };
          }
          return card;
        });
        
        return { ...player, hand: newHand };
      });
      
      return { ...prev, players: updatedPlayers };
    });
  }, []);

  const determineWinner = useCallback(() => {
    const active = gameState.players.filter(p => !p.isFolded);
    
    if (active.length === 1) {
      return { winner: active[0], handType: "Last player standing" };
    }
    
    let bestPlayer = active[0];
    let bestRanking = getHandRanking(bestPlayer.hand);
    
    for (let i = 1; i < active.length; i++) {
      const ranking = getHandRanking(active[i].hand);
      if (ranking.rank < bestRanking.rank) {
        bestPlayer = active[i];
        bestRanking = ranking;
      }
    }
    
    return { winner: bestPlayer, handType: bestRanking.name };
  }, [gameState.players]);

  const handleShowdown = useCallback(() => {
    setGameState(prev => ({ ...prev, phase: "showdown" }));
    
    setTimeout(() => {
      const result = determineWinner();
      setWinner(result.winner);
      setWinnerHandType(result.handType);
      setShowWinner(true);
    }, 1500);
  }, [determineWinner]);

  const handleNewGame = useCallback(() => {
    setGameState(initializeGame());
    setSelectedCardId(null);
    setShowWinner(false);
    setWinner(null);
    setWinnerHandType("");
  }, []);

  useEffect(() => {
    if (gameState.round > 3 || activePlayers.length === 1) {
      if (gameState.phase !== "showdown") {
        handleShowdown();
      }
      return;
    }

    if (Math.random() < 0.1 && !shiftWarning && !isShifting) {
      setShiftWarning(true);
      setTimeout(() => {
        if (Math.random() < 0.5) {
          triggerSabaccShift();
        } else {
          setShiftWarning(false);
        }
      }, 3000);
    }
  }, [gameState.round, activePlayers.length, gameState.phase, handleShowdown, shiftWarning, isShifting, triggerSabaccShift]);

  useEffect(() => {
    if (!currentPlayer.isHuman && !currentPlayer.isFolded && gameState.phase !== "showdown") {
      const timer = setTimeout(() => {
        if (gameState.phase === "betting") {
          const rand = Math.random();
          if (rand < 0.1) {
            handleFold();
          } else if (rand < 0.3 && gameState.currentBet < currentPlayer.credits) {
            handleRaise(Math.min(10, currentPlayer.credits - gameState.currentBet));
          } else if (gameState.currentBet > currentPlayer.currentBet) {
            handleCall();
          } else {
            handleCheck();
          }
        } else if (gameState.phase === "drawing") {
          const total = calculateHandTotal(currentPlayer.hand);
          if (Math.abs(total) <= 5) {
            handleStand();
          } else if (currentPlayer.hand.length > 2 && Math.random() < 0.3) {
            const worstCard = [...currentPlayer.hand].sort((a, b) => Math.abs(b.value) - Math.abs(a.value))[0];
            setSelectedCardId(worstCard.id);
            setTimeout(() => handleDiscard(), 500);
          } else {
            handleDraw();
          }
        }
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, gameState.phase, gameState.currentBet, handleFold, handleRaise, handleCall, handleCheck, handleDraw, handleStand, handleDiscard]);

  useEffect(() => {
    if (gameState.currentPlayerIndex === gameState.lastRaiseIndex && gameState.phase === "betting" && gameState.bettingRound > 1) {
      setGameState(prev => ({
        ...prev,
        phase: "drawing",
        players: prev.players.map(p => ({ ...p, currentBet: 0 })),
        currentBet: 0,
        bettingRound: 1,
      }));
    }
  }, [gameState.currentPlayerIndex, gameState.lastRaiseIndex, gameState.phase, gameState.bettingRound]);

  const winnings = winner?.isHuman 
    ? gameState.handPot + (winnerHandType.includes("Sabacc") ? gameState.sabaccPot : 0)
    : humanPlayer.currentBet;

  return (
    <div className="min-h-screen relative overflow-hidden" data-testid="sabacc-game">
      <StarField />
      <SabaccShiftOverlay isShifting={isShifting} onComplete={() => setIsShifting(false)} />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
      
      <div className="relative z-10 min-h-screen flex flex-col p-6 gap-6">
        <header className="flex items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <h1 className="text-5xl font-bold text-primary tracking-widest drop-shadow-[0_0_10px_rgba(255,232,31,0.5)]">SABACC</h1>
            <span className="text-lg text-muted-foreground font-medium">Corellian Spike</span>
          </div>
          <div className="flex items-center gap-4">
            <RulesModal />
            <GameHUD
              round={gameState.round}
              handPot={gameState.handPot}
              sabaccPot={gameState.sabaccPot}
              shiftWarning={shiftWarning}
              soundEnabled={soundEnabled}
              onNewGame={handleNewGame}
              onToggleSound={() => setSoundEnabled(!soundEnabled)}
            />
          </div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <div className="flex justify-center gap-6">
            {gameState.players.slice(1).map(player => (
              <PlayerArea
                key={player.id}
                player={player}
                position="top"
                showCards={gameState.phase === "showdown"}
              />
            ))}
          </div>

          <div className="relative">
            <div
              className={cn(
                "w-[600px] h-[320px] rounded-3xl border-8 border-amber-900/70",
                "bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950",
                "flex items-center justify-center gap-12 shadow-[0_0_60px_rgba(0,0,0,0.8)]",
                "relative"
              )}
              data-testid="sabacc-table"
            >
              <div className="absolute inset-6 border-2 border-amber-800/40 rounded-2xl" />
              <div className="absolute inset-10 border border-amber-700/20 rounded-xl" />
              
              <div className="flex items-center gap-12">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <SabaccCard faceDown size="md" />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-base text-foreground font-medium bg-black/60 px-3 py-1 rounded-full whitespace-nowrap">
                      Deck ({gameState.deck.length})
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-6">
                    <ChipStack amount={gameState.handPot} size="lg" label="Hand Pot" />
                    <ChipStack amount={gameState.sabaccPot} size="lg" label="Sabacc Pot" />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                  {gameState.junkPile.length > 0 ? (
                    <div className="relative">
                      <SabaccCard card={gameState.junkPile[gameState.junkPile.length - 1]} size="md" />
                      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-base text-foreground font-medium bg-black/60 px-3 py-1 rounded-full whitespace-nowrap">
                        Junk Pile
                      </span>
                    </div>
                  ) : (
                    <div className="relative flex items-center justify-center" style={{ width: 110, height: 165 }}>
                      <svg width="110" height="165" viewBox="0 0 110 165" className="absolute">
                        <polygon 
                          points="35.2,0 74.8,0 110,82.5 74.8,165 35.2,165 0,82.5"
                          fill="none"
                          stroke="rgba(146, 64, 14, 0.4)"
                          strokeWidth="2"
                          strokeDasharray="8 4"
                        />
                      </svg>
                      <span className="text-amber-700/60 text-sm z-10">Junk Pile</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <PlayerArea
            player={humanPlayer}
            position="bottom"
            showCards
            selectedCardId={selectedCardId}
            onCardClick={(cardId) => setSelectedCardId(selectedCardId === cardId ? null : cardId)}
          />
        </div>

        <footer className="flex justify-center pb-4">
          <BettingControls
            phase={currentPlayer.isHuman ? gameState.phase : "waiting"}
            currentBet={gameState.currentBet}
            minRaise={5}
            maxBet={humanPlayer.credits}
            playerCredits={humanPlayer.credits}
            canCheck={gameState.currentBet === humanPlayer.currentBet}
            selectedCardId={selectedCardId}
            onCall={handleCall}
            onRaise={handleRaise}
            onFold={handleFold}
            onCheck={handleCheck}
            onDraw={handleDraw}
            onStand={handleStand}
            onDiscard={handleDiscard}
            className="w-full max-w-3xl"
          />
        </footer>
      </div>

      <WinnerModal
        open={showWinner}
        winner={winner}
        handType={winnerHandType}
        winnings={winnings}
        isPlayerWin={winner?.isHuman ?? false}
        onClose={() => setShowWinner(false)}
        onPlayAgain={handleNewGame}
      />
    </div>
  );
}
