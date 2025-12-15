import React from "react";
import PropTypes from "prop-types";


const UserForm = ({ onUsernameChange, onSubmit }) => {
return (
<div>
<input
type="text"
placeholder="Unesite GitHub korisničko ime"
onChange={(e) => onUsernameChange(e.target.value)}
/>
<button onClick={onSubmit}>Pretraži</button>
</div>
);
};


UserForm.propTypes = {
onUsernameChange: PropTypes.func.isRequired,
onSubmit: PropTypes.func.isRequired
};


export default UserForm;