import React from "react";
import PropTypes from "prop-types";
import RepoList from "./RepoList";


const UserDetails = ({ user, repos, onReset }) => {
return (
<div>
<img src={user.avatar_url} alt="avatar" width="150" />
<h2>{user.name}</h2>
<p><strong>Lokacija:</strong> {user.location}</p>
<p><strong>Bio:</strong> {user.bio}</p>


<h3>Repozitoriji:</h3>
<RepoList repos={repos} />


<button onClick={onReset}>Reset</button>
</div>
);
};


UserDetails.propTypes = {
user: PropTypes.object.isRequired,
repos: PropTypes.array.isRequired,
onReset: PropTypes.func.isRequired
};


export default UserDetails;