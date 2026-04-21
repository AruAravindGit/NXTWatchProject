import {Route, Switch, Redirect} from 'react-router-dom'
import {Component} from 'react'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import VideoDetails from './components/VideoDetails'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import ContextValues from './context/ContextValues'
import Save from './components/Save'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import './App.css'

class App extends Component {
  state = {
    isDarkTheme: false,
    activeId: 'home',
    savedVideoList: [],
  }

  updateSavedVideo = (val, video) => {
    this.setState(p => {
      if (!val) {
        return {
          savedVideoList: [...p.savedVideoList, video],
        }
      }
      const filterData = p.savedVideoList.filter(
        eachval => eachval.id !== video.id,
      )
      return {
        savedVideoList: filterData,
      }
    })
  }

  toggleTheme = val => {
    this.setState({isDarkTheme: val})
  }

  changeActiveId = val => {
    this.setState({activeId: val})
  }

  render() {
    const {isDarkTheme, activeId, savedVideoList, saveVideoStatus} = this.state

    return (
      <>
        <ContextValues.Provider
          value={{
            isDarkTheme,
            activeId,
            saveVideoStatus,
            savedVideoList,
            updateSavedVideo: this.updateSavedVideo,
            toggleTheme: this.toggleTheme,
            changeActiveId: this.changeActiveId,
          }}
        >
          <Switch>
            <Route exact path="/login" component={LoginForm} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/videos/:id" component={VideoDetails} />
            <ProtectedRoute exact path="/trending" component={Trending} />
            <ProtectedRoute exact path="/gaming/" component={Gaming} />
            <ProtectedRoute exact path="/saved-videos" component={Save} />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
          </Switch>
        </ContextValues.Provider>
      </>
    )
  }
}

export default App
