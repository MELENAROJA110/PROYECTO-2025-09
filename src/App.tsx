//import Titulo from './Titulo';
import Card, { CardBody } from "./components/Card";
import List from "./components/List.tsx";

function App() {
  // jsx -> React.createElement
  const list = ["goku", "naruto", "gon","02"];
  return (
    <Card>
      <CardBody title="hola mundo" text="este es el texto" />
      <List data={list} />
      <List data={list} />
    </Card>
  );
}

export default App;
