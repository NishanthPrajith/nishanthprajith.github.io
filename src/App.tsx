import './App.scss';
import { Route, Switch, useLocation } from 'react-router-dom';
import ErrorPage from './pages/error/error';
import MainPage from './pages/main/main';
import CuriosityPage from './pages/curiosity/curiosity-page';
import PhotosPage from './pages/photos/photos';
import ProjectsPrototype from './pages/projects-prototype/projects-prototype'; // PROTOTYPE

function App() {
  const location = useLocation();

  return (
    <div className="App">
      <Switch location={location} key={location.pathname}>
        <Route exact path="/">
          <MainPage />
        </Route>
        <Route exact path="/photos">
          <PhotosPage />
        </Route>
        <Route exact path="/curiosity">
          <CuriosityPage />
        </Route>
        <Route exact path="/projects-prototype">
          <ProjectsPrototype />
        </Route>
        <Route>
          <ErrorPage />
        </Route>
      </Switch>
    </div>
  );
}

export default App;
