import React, { Component } from "react";
import UserForm from "./components/UserForm";
import UserDetails from "./components/UserDetails";


class App extends Component {
state = {
username: "",
user: null,
repos: [],
loading: false,
error: null
};


handleUsernameChange = (username) => {
this.setState({ username });
};


fetchUserData = async () => {
const { username } = this.state;


if (!username) return;


this.setState({ loading: true, error: null });


try {
const userResponse = await fetch(`https://api.github.com/users/${username}`);
if (!userResponse.ok) throw new Error("Korisnik ne postoji");
const user = await userResponse.json();


const repoResponse = await fetch(`https://api.github.com/users/${username}/repos`);
const repos = await repoResponse.json();


this.setState({ user, repos, loading: false });
} catch (error) {
this.setState({ error: error.message, loading: false });
}
};


resetApp = () => {
this.setState({
username: "",
user: null,
repos: [],
error: null
});
};


render() {
const { user, repos, loading, error } = this.state;


return (
<div style={{ padding: "20px", fontFamily: "Arial" }}>
<h1>GitHub User Search</h1>


{!user && (
<UserForm
onUsernameChange={this.handleUsernameChange}
onSubmit={this.fetchUserData}
/>
)}


{loading && <p>Učitavanje...</p>}
{error && <p style={{ color: "red" }}>{error}</p>}


{user && (
<UserDetails
user={user}
repos={repos}
onReset={this.resetApp}
/>
)}
</div>
);
}
}


export default App;