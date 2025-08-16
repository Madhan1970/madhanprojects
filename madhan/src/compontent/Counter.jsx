
import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      bgColor: 'white' 
    };
  }
  setBlack = () => {
    this.setState({ bgColor: 'black'});
  };

  setWhite = () => {
    this.setState({ bgColor: 'white' });
  };

  render() {
    return (
      <div className="container" style={{ backgroundColor: this.state.bgColor }}>
        
        <button className="btn" onClick={this.setBlack}>Black</button>
        <button className="btn" onClick={this.setWhite}>White</button>
      </div>
    );
  }
}

export default Counter;

