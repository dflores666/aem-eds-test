export default function Counter() {
  const [count, setCount] = React.useState(0);

  return React.createElement(
    "div",
    {
      style: { padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" },
    },
    React.createElement("p", null, `Valeur actuelle : ${count}`),
    React.createElement("button", { onClick: () => setCount(count + 1) }, "+1"),
    React.createElement("button", { onClick: () => setCount(count - 1) }, "-1")
  );
}
