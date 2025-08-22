import React, {useRef} from 'react';
import Draggable from 'react-draggable';
import ReactMarkdown from 'react-markdown';


const Note = (props) => {
    console.log('Note component props:', props);

    const nodeRef = useRef(null);

    const renderDeleteButton = () => {
        return(
            <button onClick={props.deleteNote}>delete note</button>
        );};

    const renderEditButton = () => {
        if (props.editingID == props.id) {
            return(<button onClick={() => {props.beginEditingNote('jg');}}> save note</button>);
        }
        if (props.editingID != props.id) {
            return(<button onClick={() => {props.beginEditingNote(props.id);}}> edit note</button>);
        }
        else {
            return(<p> you should never see this text</p>);
        };
    };
    
    const renderNoteContent = () => {
        if (props.editingID == props.id) {
            return(
                <div>
                    <input
                        type="text"
                        value={props.title}
                        onChange={(e) => props.editNote({ title: e.target.value })}
                        />
                    <textarea
                        value={props.text}
                        onChange={(e) => props.editNote({ text: e.target.value })}
                        />
                </div>
            );
        } else {
            return(
                <div>
                    <ReactMarkdown>{props.title || ''}</ReactMarkdown>
                    <ReactMarkdown>{props.text || ''}</ReactMarkdown>
                </div>
            );
        }
    };

    return (
        <div className="note">
            <Draggable
                nodeRef={nodeRef}
                position={{x: props.x, y: props.y}}
                handle='.drag-me'
                onDrag={(e, data) => {
                    props.editNote({ x: data.x, y: data.y });
                }}
                >
                    <div className='drag-me' ref={nodeRef}>
                        <div>
                            {renderDeleteButton()}
                            {renderEditButton()}
                        </div>
                        {renderNoteContent()}
                    </div>
            </Draggable>
            <br></br>
        </div>
    );
};

export default Note;