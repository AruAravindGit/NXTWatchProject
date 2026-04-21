import {formatDistanceToNow} from 'date-fns'

import {
  TextContainer,
  ImageElement,
  VideoList,
  ParaGraph,
  ProfileConatiner,
  ProfileImg,
  ViewsParaGraph,
  LinkElement,
} from './styledComponents'

import ContextValues from '../../context/ContextValues'

const VideosList = props => {
  const {video} = props

  const date = formatDistanceToNow(new Date(video.published_at))
  return (
    <ContextValues.Consumer>
      {val => {
        const {isDarkTheme} = val
        return (
          <LinkElement to={`/videos/${video.id}`} value={isDarkTheme}>
            <VideoList>
              <ImageElement src={video.thumbnail_url} alt="video thumbnail" />
              <ProfileConatiner>
                <ProfileImg
                  src={video.channel.profile_image_url}
                  alt="channel logo"
                />
                <div>
                  <ParaGraph>{video.title}</ParaGraph>
                  <ParaGraph>{video.channel.name}</ParaGraph>
                  <TextContainer>
                    <ViewsParaGraph>{video.view_count} views</ViewsParaGraph>
                    <ViewsParaGraph>{video.published_at}</ViewsParaGraph>
                  </TextContainer>
                </div>
              </ProfileConatiner>
            </VideoList>
          </LinkElement>
        )
      }}
    </ContextValues.Consumer>
  )
}

export default VideosList
