import React, { useState, Component } from 'react';

export default function ComponentDidMountWrapper() {
  const [show, setShow] = useState(true);

  return (
    <div>
      {show && <ColorComponent />}
      <button onClick={() => setShow(false)}>Click to Remove Component</button>
    </div>
  );
}

class ColorComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      color: 'red'
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ color: 'violet' });
    }, 2000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.color !== this.state.color) {
      console.log('Component color changed from', prevState.color, 'to', this.state.color);
    }
  }

  componentWillUnmount() {
    console.log('Component is removed');
  }

  render() {
    return (
      <div>
        <h1 style={{ color: this.state.color }}>HAI!!!!</h1>
      </div>
    );
  }
}
