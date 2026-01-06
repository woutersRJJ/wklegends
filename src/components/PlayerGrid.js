import { useState } from "react";
import PlayerCard from "./PlayerCard";

export default function PlayerGrid() {
    const [players, setPlayers] = useState([
        {
            id: 1,
            name: "Lionel Messi",
            country: "Argentina",
            bio: "Daniel Alberto Passarella (born 25 May 1953) is an Argentine former footballer and manager, who is considered one of the greatest defenders of all time.[2][3][4] As a player for Argentina, he was part of two FIFA World Cup-winning teams; he captained his nation to victory at the 1978 World Cup which Argentina hosted, and was also part of the winning squad in 1986.He was the only Argentine player to win two world cups."
        },
        {
            id: 2,
            name: "Cristiano Ronaldo",
            country: "Portugal",
            bio: "Powerful forward with elite athleticism and a legendary scoring record."
        },
        {
            id: 3,
            name: "Kylian Mbappé",
            country: "France",
            bio: "Explosive attacker known for blistering pace and sharp finishing."
        }
    ]);

    const updatePlayer = (updated) => {
        setPlayers(players.map(p => (p.id === updated.id ? updated : p)));
    };

    return (
        <div className="player-grid">
            {players.map((p) => (
                <PlayerCard key={p.id} player={p} onUpdate={updatePlayer} />
            ))}
        </div>
    );
}
