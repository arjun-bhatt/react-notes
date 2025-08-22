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
    const [IDofCurrentlyEditedNote, setIDofCurrentlyEditedNote] = React.useState();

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

    function editNote(id, updatedFields) {
        console.log('editNote called for id:', id, 'with fields:', updatedFields);
        setNotes(
            produce((draft) => {
                if (draft[id]) {
                    draft[id] = { ...draft[id], ...updatedFields };
                }
                else {
                    console.log(`Note with id ${id} not found. How the fuck did you even do this.`);
                }
            })
        );
    }

    function beginEditingNote(IDofNoteWithEditAttempt) {
        console.log('entering edit mode! IDofCurrentlyEditedNote =', IDofCurrentlyEditedNote, 'updating to:', IDofNoteWithEditAttempt);
        setIDofCurrentlyEditedNote(IDofNoteWithEditAttempt);
        }

    return(
        <div>
    <NewNoteButton addNote={addNote}/>

    {Object.entries(notes).map(([id, note]) => (
        <div key={id}>
            <Note
                id={id}
                editingID={IDofCurrentlyEditedNote} //I want every note to know which note is being edited
                title={note.title}
                text={note.text}
                x={note.x}
                y={note.y}
                zIndex={note.zIndex}
                deleteNote={() => deleteNote(id)} // so you are always passing the note's ID here, so in the Note component you don't need to specify anything
                editNote={(updatedFields) => editNote(id, updatedFields)} //maybe needs an ID next to updatedFields? 
                beginEditingNote={(IDofNoteWithEditAttempt) => beginEditingNote(IDofNoteWithEditAttempt)} 
                // while here, you do want to specify the parameter passed to the editing function is whatever is sent from the Note component
            />
        </div>
    ))}
</div>
);
} 

export default App;