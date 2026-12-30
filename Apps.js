 import React from "react"; 
 import ReactDOM from "react-dom/client";
    // const heading = React.createElement('h1',{},"Hello React from React");

    // const heading2= React.createElement('h2',{},"Hello React from React2");
    // const root = ReactDOM.createRoot(document.getElementById('root'));
    // root.render(React.createElement(React.Fragment, {}, heading, heading2));
  
// <div id ="parent">
//     <div id="child">
//         <p>Hello React from React</p>
//         </div>
//     </div>
    const parent =React.createElement('div',{id:'parent'},
    [React.createElement("div",{id:"child2"},[React.createElement('p',{}," React from React"),React.createElement('p',{},"Hello React from React2")]),React.createElement("div",{id:"child"},[React.createElement('p',{},"Hello React from React"),React.createElement('p',{},"Hello React from React2")])]);
    const root=ReactDOM.createRoot(document.getElementById('root'));
    root.render(parent);
