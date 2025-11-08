import React, { Component } from 'react';

class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.increment = this.increment.bind(this);
    this.decrement = this.decrement.bind(this);
  }

  increment() { this.setState(s => ({ count: s.count + 1 })); }
  decrement() { if (this.state.count > 0) this.setState(s => ({ count: s.count - 1 })); }

  render() {
    const { count } = this.state;
    return (
      <div className="counter-card">
        <h2 className="counter-title">Class Component</h2>
        <div className="counter-display">{count}</div>
        <div className="counter-buttons">
          <button className="btn btn-decrement" onClick={this.decrement} disabled={count === 0}>-</button>
          <button className="btn btn-increment" onClick={this.increment}>+</button>
        </div>
      </div>
    );
  }
}

export default ClassCounter;
