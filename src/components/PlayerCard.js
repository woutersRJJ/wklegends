import { useState } from "react";

export default function PlayerCard({ player, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState(player);
    const [backup, setBackup] = useState(null); // store original values

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const startEditing = () => {
        setBackup(form);      // save original values
        setIsEditing(true);
    };

    const saveChanges = () => {
        onUpdate(form);
        setIsEditing(false);
    };

    const cancelEdit = () => {
        setForm(backup);      // restore original values
        setIsEditing(false);
    };

    return (
        <div className="player-card">
            {isEditing ? (
                <>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="input"
                    />
                    <input
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                        className="input"
                    />

                    <textarea
                        name="bio"
                        value={form.bio}
                        onChange={handleChange}
                        className="textarea"
                        rows={6}                 // shows more lines immediately
                        onInput={(e) => {
                            e.target.style.height = "auto";
                            e.target.style.height = e.target.scrollHeight + "px";
                        }}
                    />


                    <div className="btn-row">
                        <button onClick={saveChanges} className="btn-save">Save</button>
                        <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                    </div>
                </>
            ) : (
                <>
                    <h2 className="player-name">{form.name}</h2>
                    <p className="player-country">{form.country}</p>
                    <p className="player-bio">{form.bio}</p>

                    <button onClick={startEditing} className="btn-edit">Edit</button>
                </>
            )}
        </div>
    );
}
