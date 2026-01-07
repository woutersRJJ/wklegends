import {useEffect, useState} from "react";
import PlayerCard from "./PlayerCard";
import {getCollection, update} from "../services/firestore";
import {toast} from "react-toastify";

export default function PlayerGrid() {

    const [players,setPlayers]=useState([])

    useEffect(() => {
        loadPlayers().then(()=>console.log('players ingelezen'));
    }, []);

    async function loadPlayers() {
        const players = await getCollection('legends');
        setPlayers(players);
    }

    const updatePlayer = (player) => {
        setPlayers(players.map(p => (p.id === player.id ? player : p)));
        update(player).then(() =>toast.success('Player succesfully updated') );
    };

    return (
        <div className="player-grid">
            {players.map((p) => (
                <PlayerCard key={p.id} player={p} onUpdate={updatePlayer}/>
            ))}
        </div>
    );
}
