import React, {  } from 'react';

class ColorBoxx extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      color: props.color,
      prevColor: null
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.color !== prevState.color) {
      return { color: nextProps.color };
    }
    return null;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    // capture the previous color
    if (prevState.color !== this.state.color) {
      return prevState.color;
    }
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    if (snapshot !== 'green') {
      // update state with previous color
      this.setState({ prevColor: snapshot });
    }
  }

  render() {
    return (
      <div>
        <h2>Current color: {this.state.color}</h2>
        <h3>Previous color: {this.state.prevColor}</h3>
        <div style={{
          width: '100px',
          height: '100px',
          backgroundColor: this.state.color,
          border: '1px solid black'
        }}>
        </div>
      </div>
    );
  }
}

export default ColorBoxx;
