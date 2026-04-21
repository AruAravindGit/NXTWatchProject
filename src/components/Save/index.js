import {
  VideoDetailContainer,
  VideoDetailsDirection,
  TrendRouteContainer,
  UlRouteContainer,
  RoutePara,
  ListItem,
  SaveIcon,
  FailureHeading,
  FailureTrext,
  FailureImg,
  FailureContainer,
} from './styledComponents'
import SavedVideos from '../SavedVideos'
import ContextValues from '../../context/ContextValues'
import Header from '../Header'
import LeftNavBar from '../LeftNavBar'

const Save = () => (
  <ContextValues.Consumer>
    {val => {
      const {isDarkTheme, savedVideoList} = val
      console.log(savedVideoList, 'saved')
      return (
        <VideoDetailContainer darkTheme={isDarkTheme} data-testid="savedVideos">
          <Header />
          <VideoDetailsDirection>
            <LeftNavBar />
            <div>
              <TrendRouteContainer>
                <ListItem as="div">
                  <SaveIcon />
                  <RoutePara as="h1">Saved Videos</RoutePara>
                </ListItem>
                {savedVideoList.length === 0 ? (
                  <FailureContainer>
                    <FailureImg
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png "
                      alt="no saved videos"
                    />
                    <FailureHeading>No saved videos found</FailureHeading>
                    <FailureTrext>
                      You can save your videos while watching them
                    </FailureTrext>
                  </FailureContainer>
                ) : (
                  <UlRouteContainer darkTheme={isDarkTheme}>
                    {savedVideoList.map(eachVal => (
                      <SavedVideos key={eachVal.id} video={eachVal} />
                    ))}
                  </UlRouteContainer>
                )}
              </TrendRouteContainer>
            </div>
          </VideoDetailsDirection>
        </VideoDetailContainer>
      )
    }}
  </ContextValues.Consumer>
)
export default Save
