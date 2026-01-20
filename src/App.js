import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "A passionate software developer with a love for React and clean code.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Frontend Developer"
      },
      shows: false,
      mountTime: 0
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountTime: prevState.mountTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  render() {
    const { Person, shows, mountTime } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>React Class Component State</h1>
          
          <div className="timer-container">
            <p>Component mounted since: {this.formatTime(mountTime)}</p>
          </div>

          <button className="toggle-btn" onClick={this.toggleShow}>
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {shows && (
            <div className="profile-card">
              <img src={Person.imgSrc} alt={Person.fullName} className="profile-img" />
              <h2>{Person.fullName}</h2>
              <h3>{Person.profession}</h3>
              <p>{Person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
