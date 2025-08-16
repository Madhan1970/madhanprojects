import React, { Component } from 'react';
import ColorBox from './ColorBox';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      color: 'orange'
    };
  }

  changeColor = () => {
    const newColor = this.state.color === 'orange' ? 'green' : 'orange';
    this.setState({ color: newColor });
  }

  render() {
    return (
      <div>
        <button onClick={this.changeColor}>Toggle Color</button>
        <ColorBox color={this.state.color} />
      </div>
    );
  }
}

export default App;
