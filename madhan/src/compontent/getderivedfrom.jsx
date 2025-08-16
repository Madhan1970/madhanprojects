import React, { Component } from 'react';

class ColorBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      color: props.color  // initialize state with prop
    };
  }
  changeColor = () => {
    this.setState({ color: this.state.color === 'red' ? 'blue' : 'red' });
  }

  // static lifecycle method to update state if props change
  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.color !== prevState.color) {
      return { color: nextProps.color };
    }
    return null; // no state update needed
  }


  render() {
    return (
      <div>
        <h2>Current color: {this.state.color}</h2>
        <div style={{
          width: '100px',
          height: '100px',
          backgroundColor: this.state.color,
          border: '1px solid black'
        }}>
        </div>
         <button onClick={this.changeColor}>Toggle Color</button>
        <ColorBox color={this.state.color} />
      </div>
    );
  }
}

export default ColorBox;
