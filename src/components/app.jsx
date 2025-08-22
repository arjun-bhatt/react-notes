import React from 'react';
import NewNoteButton from './newNoteButton.jsx';
import Note from './note.jsx'; // Import the Note component
import { produce } from 'immer';

function App(props) {

    const initialState = {
            1: {title: 'testing',
                text: 'I is a note',
                x: 400,
                y: 12,
                zIndex: 26},

            2: {title: 'testing2',
                text: 'I is a note2',
                x: 450,
                y: 120,
                zIndex: 26},

            3: {title: 'testing3',
                text: 'I is a note3',
                x: 500,
                y: 220,
                zIndex: 26}
        };

    const [notes, setNotes] = React.useState(initialState);

    function deleteNote(id){
        setNotes(
            produce((draft) => {
                console.log('delete note called for id:', id, 'draft =', draft);
                delete draft[id]; // so your error was previously using draft.id, when you need draft[id]
            })
        );}

    function addNote(){
        const newId = Date.now(); // simple unique id based on timestamp
        setNotes(
            produce((draft) => {
                draft[newId] = {
                    title: 'New Note',
                    text: 'This is a new note.',
                    x: 100,
                    y: 100,
                    zIndex: 1
                };
            })
        );
    }

    return(
        <div>
    <NewNoteButton addNote={addNote}/>

    {Object.entries(notes).map(([id, note]) => (
        <div key={id}>
            <Note
                id={id}
                title={note.title}
                text={note.text}
                x={note.x}
                y={note.y}
                zIndex={note.zIndex}
                deleteNote={() => deleteNote(id)}
            />
        </div>
    ))}
</div>
);
} 

export default App;