import type { FC, ReactElement } from "react";
import DashboardRemote from "./packages/product";

interface Props {}

const App: FC<Props> = (): ReactElement => {
  return <div>
    pfm web app
    <DashboardRemote/>
  </div>;
};

export default App;
