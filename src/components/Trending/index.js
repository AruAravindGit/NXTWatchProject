import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {
  VideoDetailContainer,
  VideoDetailsDirection,
  TrendRouteContainer,
  UlRouteContainer,
  RoutePara,
  ListItem,
  TrendIcon,
  FailureButton,
  FailureHeading,
  FailureTrext,
  FailureImg,
  FailureContainer,
} from './styledComponets'
import ContextValues from '../../context/ContextValues'
import TrendVideos from '../TrendVideos'
import Header from '../Header'
import LeftNavBar from '../LeftNavBar'

const constApiStatus = {
  initial: 'initial',
  loader: 'loader',
  success: 'success',
  failure: 'failure',
}

class Trending extends Component {
  state = {
    apiStatus: constApiStatus.initial,
    videoData: {},
  }

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    this.setState({apiStatus: constApiStatus.loader})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/trending`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.setState({videoData: data, apiStatus: constApiStatus.success})
      console.log(data)
    } else {
      this.setState({apiStatus: constApiStatus.failure})
    }
  }

  searchValues = () => {
    this.getDetails()
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <FailureContainer>
      <FailureImg
        sr="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <FailureHeading>Oops! Something Went Wrong</FailureHeading>
      <FailureTrext>
        We are having some trouble to complete your request. Please try again.
      </FailureTrext>
      <FailureButton onClick={this.searchValues}>Retry</FailureButton>
    </FailureContainer>
  )

  renderVideoView = () => {
    const {videoData} = this.state
    const videosdata = videoData.videos
    return (
      <TrendRouteContainer>
        <ListItem as="div">
          <TrendIcon />
          <RoutePara as="h1">Trending</RoutePara>
        </ListItem>
        <UlRouteContainer>
          {videosdata.map(eachVal => (
            <TrendVideos key={eachVal.id} video={eachVal} />
          ))}
        </UlRouteContainer>
      </TrendRouteContainer>
    )
  }

  renderAllVideos = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constApiStatus.success:
        return this.renderVideoView()
      case constApiStatus.loader:
        return this.renderLoaderView()
      case constApiStatus.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <ContextValues.Consumer>
        {val => {
          const {isDarkTheme} = val
          console.log(isDarkTheme)
          return (
            <VideoDetailContainer
              darkTheme={isDarkTheme}
              data-testid="trending"
            >
              <Header />
              <VideoDetailsDirection>
                <LeftNavBar />
                <div>{this.renderAllVideos()}</div>
              </VideoDetailsDirection>
            </VideoDetailContainer>
          )
        }}
      </ContextValues.Consumer>
    )
  }
}
export default Trending
