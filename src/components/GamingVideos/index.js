import {
  ImgElement,
  HeadingElement,
  ContentContainer,
  Paragraph,
  LinkElement,
} from './styledComponents'

import ContextValues from '../../context/ContextValues'

const GamingVideos = props => {
  const {video} = props
  return (
    <ContextValues.Consumer>
      {val => {
        const {isDarkTheme} = val
        return (
          <LinkElement to={`videos/${video.id}`} darkTheme={isDarkTheme}>
            <ContentContainer>
              <ImgElement src={video.thumbnail_url} alt="video thumbnail" />
              <HeadingElement as="p">{video.title}</HeadingElement>
              <Paragraph>{video.view_count}</Paragraph>
            </ContentContainer>
          </LinkElement>
        )
      }}
    </ContextValues.Consumer>
  )
}

export default GamingVideos
