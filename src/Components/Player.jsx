import React, { useState } from "react";

function Player({ initialName, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(initialName);
  //updating state based on the previous value of state.
  /** *****Important******
   * If new State depends upon the previous state updating state setIsEditing(!isEditing) is not a good practice.
   * Instead, pass a function to your state updating function. This function will automatically be called by react and will
   * recieve the guaranteed latest state value.
   * setIsEditing(wasEditing=>!wasEditing);
   */
  const clickHandler = () => {
    /** why setting setISEditing(false) is not a good practice.
     * React will schedule this update for future, which means it does not happens instantly.
     * Though the changes are seen immediately, these are the scheduled events and not performed instantly
     * when setIsEditing is called twice
     * setIsEditing(!editing)  //schedules a state update to true
     * setIsEditing(!editing)  //Expected to set to false but will schedule to set true.
     */

    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, name);
    }
  };
  const handleChange = (event) => {
    setName(event.target.value);
  };
  const inputDisplay = isEditing ? (
    <>
      {/* Two way Binding */}
      <input type="text" required value={name} onChange={handleChange} />
    </>
  ) : (
    <span className="player-name">{name}</span>
  );
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {inputDisplay}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={clickHandler}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}

export default Player;
