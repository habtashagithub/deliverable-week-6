import React, { Component } from "react";

class Stats extends Component {
  componentDidMount() {
    console.log("Stats Mounted");
  }

  componentDidUpdate(prevProps) {
    if (prevProps.total !== this.props.total) {
      console.log("Student count updated");
    }
  }

  componentWillUnmount() {
    console.log("Stats Unmounted");
  }

  render() {
    return (
      <div className="stats">
        Total Students: {this.props.total}
      </div>
    );
  }
}

export default Stats;