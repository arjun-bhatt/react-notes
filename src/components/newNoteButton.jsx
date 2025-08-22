import React from 'react';

const NewNoteButton = (props) => {
    return (
        <button className="new-note-button" onClick={props.addNote}>
            New Note
        </button>
    );
};

export default NewNoteButton;