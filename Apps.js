import React from "react";
import ReactDOM from "react-dom/client";
const number = 100;
const name = "giriraj";
const TitleComponent = () => {
    return (
        <div id="title">
            {name}
            <h1>Hello React tITLEcompoent</h1>{" "}
        </div>
    );
};
const HeadingComponent = () => {
    return (
        <div id="heading">
            <h1>Hello React</h1>
            <TitleComponent />
            {number}
        </div>
    );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
