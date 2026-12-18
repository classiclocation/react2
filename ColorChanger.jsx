import React from "react";

export default class ColorChanger extends React.Component {
  state = { selectedColor: this.props.colors[0].value };

  render() {
    const { selectedColor } = this.state;

    return (
      <section style={{ backgroundColor: selectedColor }}>
        <label>
          Background Color
          <select
            value={selectedColor}
            onChange={(event) => this.setState({ selectedColor: event.target.value })}
          >
            {this.props.colors.map(({ name, value }) => (
              <option key={value} value={value}>{name}</option>
            ))}
          </select>
        </label>
      </section>
    );
  }
}
