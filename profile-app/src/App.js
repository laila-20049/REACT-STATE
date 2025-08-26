import React, { Component } from "react";

class App extends Component {
  // state ديالنا
  state = {
    person: {
      fullName: "Messoudi Laila",
      bio: "Étudiant passionné par React",
      imgSrc: "data:image/png;base64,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", // تقدر تبدل الصورة
      profession: "Fullstack Developer"
    },
    shows: false,
    timeSinceMount: 0
  };

  // lifecycle: منين الكمبونونت يتـركب
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prev => ({ timeSinceMount: prev.timeSinceMount + 1 }));
    }, 1000);
  }

  // lifecycle: منين الكمبونونت يتحيّد
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        {/* الزرّ */}
        <button
          onClick={() => this.setState({ shows: !this.state.shows })}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            marginBottom: "20px",
            cursor: "pointer"
          }}
        >
          Toggle Profile
        </button>

        {/* عرض الشخص */}
        {this.state.shows && (
          <div>
            <h2>{this.state.person.fullName}</h2>
            <p>{this.state.person.bio}</p>
            <img
              src={this.state.person.imgSrc}
              alt="profile"
              style={{ borderRadius: "10px" }}
            />
            <h4>{this.state.person.profession}</h4>
          </div>
        )}

        {/* عرض الوقت */}
        <p>Component mounted since: {this.state.timeSinceMount} seconds</p>
      </div>
    );
  }
}

export default App;
