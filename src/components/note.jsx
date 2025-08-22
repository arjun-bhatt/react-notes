import React from 'react';

const Note = (props) => {
    console.log('Note component props:', props);
    return (
        <div className="note">
            <h2>{props.title}</h2>
                <div>
                    <button onClick={() => {
                        props.deleteNote(props.id);
                    }}>
                     delete note</button> 
            <button> edit note</button>
            </div>
            <p>{props.text} {props.id} {props.x} {props.y} {props.zIndex}</p>
            <br></br>
        </div>
    );
};

export default Note;