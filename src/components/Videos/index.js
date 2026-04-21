import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {
  UnorderList,
  VideoResult,
  SearchButton,
  InputContainer,
  InputElement,
  SearchIcon,
  FailureButton,
  FailureHeading,
  FailureTrext,
  FailureImg,
  FailureContainer,
} from './styledComponents'

import VideosList from '../VideosList'

const constApiStatus = {
  initial: 'initial',
  loader: 'loader',
  success: 'success',
  failure: 'failure',
}

class Videos extends Component {
  state = {apiStatus: constApiStatus.initial, dataList: {}, searchValue: ''}

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    const {searchValue} = this.state
    console.log(searchValue)
    this.setState({apiStatus: constApiStatus.loader})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchValue}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.setState({dataList: data, apiStatus: constApiStatus.success})
    } else {
      this.setState({apiStatus: constApiStatus.failure})
    }
  }

  changeVideoValue = () => {
    this.getVideos()
  }

  changeVideos = event => {
    this.setState({searchValue: event.target.value})
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <FailureContainer>
      <FailureImg
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <FailureHeading>Oops! Something Went Wrong</FailureHeading>
      <FailureTrext>
        We are having some trouble to complete your request. Please try again.
      </FailureTrext>
      <FailureButton onClick={this.changeVideoValue}>Retry</FailureButton>
    </FailureContainer>
  )

  renderSuccessView = () => {
    const {dataList, searchValue} = this.state
    return (
      <>
        <VideoResult>
          <InputContainer>
            <InputElement
              type="search"
              onChange={this.changeVideos}
              value={searchValue}
            />
            <SearchButton
              onClick={this.changeVideoValue}
              data-testid="searchButton"
              type="button"
            >
              <SearchIcon />
            </SearchButton>
          </InputContainer>
          {dataList.videos.length === 0 ? (
            <FailureContainer>
              <FailureImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                alt="no videos"
              />
              <FailureHeading>No Search results found</FailureHeading>
              <FailureTrext>
                Try different key words or remove search filter.
              </FailureTrext>
              <FailureButton onClick={this.changeVideoValue}>
                Retry
              </FailureButton>
            </FailureContainer>
          ) : (
            <UnorderList>
              {dataList.videos.map(eachVideo => (
                <VideosList key={eachVideo.id} video={eachVideo} />
              ))}
            </UnorderList>
          )}
        </VideoResult>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constApiStatus.success:
        return this.renderSuccessView()
      case constApiStatus.loader:
        return this.renderLoaderView()
      case constApiStatus.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }
}

export default Videos
