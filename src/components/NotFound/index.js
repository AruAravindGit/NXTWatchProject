import {
  FailureHeading,
  FailureTrext,
  FailureImg,
  FailureContainer,
  NotfoundContainer,
  NotFoundDirection,
} from './styledComponents'
import Header from '../Header'
import LeftNavBar from '../LeftNavBar'
import ContextValues from '../../context/ContextValues'

const NotFound = () => (
  <ContextValues.Consumer>
    {val => {
      const {isDarkTheme} = val
      const imgLogo = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
      return (
        <NotfoundContainer isDarkTheme={isDarkTheme}>
          <Header />
          <NotFoundDirection>
            <LeftNavBar />
            <FailureContainer>
              <FailureImg src={imgLogo} alt="not found" />
              <FailureHeading>Page Not Found</FailureHeading>
              <FailureTrext>
                We are sorry, the page you requested could not be found.
              </FailureTrext>
            </FailureContainer>
          </NotFoundDirection>
        </NotfoundContainer>
      )
    }}
  </ContextValues.Consumer>
)
export default NotFound
