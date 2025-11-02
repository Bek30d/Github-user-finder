import ProfileCard from "./components/ProfileCard";
import SearchBar from "./components/SearchBar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabPanel from "./components/TabPanel";
import { useState } from "react";
import RepoList from "./components/RepoList";
import About from "./components/About";

function App() {
  const [tab, setTab] = useState(0);

  return (
    <>
      <SearchBar />
      <ProfileCard />

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            aria-label="profile tabs"
          >
            <Tab id="tab-0" aria-controls="tabpanel-0" label="Repositories" />
            <Tab id="tab-1" aria-controls="tabpanel-1" label="About" />
          </Tabs>
          <TabPanel value={tab} index={0}>
            <RepoList />
          </TabPanel>
          <TabPanel value={tab} index={1}>
            <About />
          </TabPanel>
        </CardContent>
      </Card>
    </>
  );
}

export default App;
