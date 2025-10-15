import React, { Component } from 'react';

class DisplayValue1 extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div>
                <h2>Name = {this.props.name}</h2>
                <h2>Roll No = {this.props.roll}</h2>
                <h2>Branch = {this.props.branch}</h2>
            </div>
        );
    }
}

export default DisplayValue1;
