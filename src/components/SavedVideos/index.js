import {formatDistanceToNow} from 'date-fns'
import {
  ContentContainer,
  ParaGraph,
  ViewsParaGraph,
  ImgElement,
  HeadingElement,
  TextContainer,
  LinkElement,
} from './styledComponents'

import ContextValues from '../../context/ContextValues'

const SavedVideos = props => {
  const {video} = props
  const date = formatDistanceToNow(new Date(video.published_at))
  return (
    <ContextValues.Consumer>
      {val => {
        const {isDarkTheme} = val
        return (
          <LinkElement to={`/videos/${video.id}`} darkTheme={isDarkTheme}>
            <ContentContainer>
              <ImgElement src={video.thumbnail_url} alt="video thumbnail" />
              <div>
                <HeadingElement as="p">{video.title}</HeadingElement>
                <ParaGraph>{video.channel.name}</ParaGraph>
                <TextContainer>
                  <ViewsParaGraph>{video.view_count} views</ViewsParaGraph>
                  <ViewsParaGraph as="p">{video.published_at}</ViewsParaGraph>
                </TextContainer>
              </div>
            </ContentContainer>
          </LinkElement>
        )
      }}
    </ContextValues.Consumer>
  )
}
export default SavedVideos
