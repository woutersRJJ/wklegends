import "./App.css";
import PlayerGrid from "./components/PlayerGrid";
import "./services/firestore"

export default function App() {
    
    return (
        <div className="app">
            <h1>FIFA legendes</h1>
            <PlayerGrid />
        </div>
    );
}
