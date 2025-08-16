import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  shouldComponentUpdate(nextProps, nextState) {
    // Only update if the count is an even number
    console.log('Current count:', this.state.count, 'Next count:', nextState.count);
    if (nextState.count % 2 === 0) {
      return true; // allow re-render
    }
    return false; // block re-render
  }

  increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  }

  render() {
    console.log('Rendering...');
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Count: {this.state.count}</h1>
        <button onClick={this.increment}>Increment</button>
        <p>(Component will re-render only when count is even)</p>
      </div>
    );
  }
}

export default Counter;
