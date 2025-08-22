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

    const [notes,] = React.useState(initialState);

    function deleteNote(id){
        console.log('delete note called for id:', id);
         return produce((draftState) => {
            console.log('draftState before deletion:', draftState);
            delete draftState.id;} // and theoretically produce makes this the new baseState
         );
         }

    console.log('notes =', notes);

    return(
        <div>
    <NewNoteButton />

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