import {Component} from 'react'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {
  VideoDetailContainer,
  VideoDetailsDirection,
  ProfileConatiner,
  ParaGraph,
  ProfileImg,
  TextContainer,
  ViewsParaGraph,
  VideoDetailsRouteContainer,
  TitleParaGraph,
  LikesAndViews,
  SaveIcon,
  FailureButton,
  FailureHeading,
  FailureTrext,
  FailureImg,
  FailureContainer,
  LikeContainer,
  DisLikeContainer,
  SaveContainer,
  LikeButton,
  DisLikeButton,
  SaveButton,
} from './styledComponents'
import ContextValues from '../../context/ContextValues'
import LeftNavBar from '../LeftNavBar'
import Header from '../Header'

const constApiStatus = {
  initial: 'initial',
  loader: 'loader',
  success: 'success',
  failure: 'failure',
}

class VideoDetails extends Component {
  state = {
    apiStatus: constApiStatus.initial,
    videoData: {},
    likeStatus: false,
    disLikeStatus: false,
  }

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    const {match} = this.props
    const {params} = match
    this.setState({apiStatus: constApiStatus.loader})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${params.id}`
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

  likeButton = () => {
    this.setState(p => ({likeStatus: !p.likeStatus, disLikeStatus: false}))
  }

  disLikeButton = () => {
    this.setState(p => ({disLikeStatus: !p.disLikeStatus, likeStatus: false}))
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
      <FailureButton>Retry</FailureButton>
    </FailureContainer>
  )

  renderVideoView = () => {
    const {videoData, likeStatus, disLikeStatus} = this.state
    const video = videoData.video_details
    const date = formatDistanceToNow(new Date(video.published_at))
    console.log(likeStatus, disLikeStatus)
    return (
      <ContextValues.Consumer>
        {val => {
          const {isDarkTheme, updateSavedVideo, savedVideoList} = val

          const saveVideoStatus = savedVideoList.some(
            each => each.id === video.id,
          )
          console.log(saveVideoStatus)

          const saveVideo = () => {
            updateSavedVideo(saveVideoStatus, video)
          }
          return (
            <VideoDetailContainer
              darkTheme={isDarkTheme}
              data-testid="videoItemDetails"
            >
              <Header />
              <VideoDetailsDirection>
                <LeftNavBar />
                <VideoDetailsRouteContainer>
                  <ReactPlayer
                    url={video.video_url}
                    width="100%"
                    height="500px"
                  />
                  <TitleParaGraph>{video.title}</TitleParaGraph>
                  <LikesAndViews>
                    <TextContainer>
                      <ViewsParaGraph>{video.view_count} views</ViewsParaGraph>
                      <ViewsParaGraph>{video.published_at}</ViewsParaGraph>
                    </TextContainer>
                    <TextContainer>
                      <LikeContainer like={likeStatus}>
                        <SaveIcon />
                        <LikeButton like={likeStatus} onClick={this.likeButton}>
                          Like
                        </LikeButton>
                      </LikeContainer>
                      <DisLikeContainer disLike={disLikeStatus}>
                        <SaveIcon />
                        <DisLikeButton
                          disLike={disLikeStatus}
                          onClick={this.disLikeButton}
                        >
                          Dislike
                        </DisLikeButton>
                      </DisLikeContainer>
                      <SaveContainer saveStatus={saveVideoStatus}>
                        <SaveIcon />
                        <SaveButton
                          onClick={saveVideo}
                          saveStatus={saveVideoStatus}
                        >
                          {saveVideoStatus ? 'saved' : 'save'}
                        </SaveButton>
                      </SaveContainer>
                    </TextContainer>
                  </LikesAndViews>
                  <hr />
                  <ProfileConatiner>
                    <ProfileImg
                      src={video.channel.profile_image_url}
                      alt="channel logo"
                    />
                    <div>
                      <ParaGraph>{video.channel.name}</ParaGraph>
                      <ParaGraph>{video.channel.subscriber_count}</ParaGraph>
                      <ParaGraph>{video.description}</ParaGraph>
                    </div>
                  </ProfileConatiner>
                </VideoDetailsRouteContainer>
              </VideoDetailsDirection>
            </VideoDetailContainer>
          )
        }}
      </ContextValues.Consumer>
    )
  }

  render() {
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
}

export default VideoDetails
