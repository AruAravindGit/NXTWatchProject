import {Component} from 'react'
import {
  HomeContainer,
  RoutePara,
  HomeDirection,
  BannerContainer,
  VideosContainer1,
  LogoImage,
  GetItNow,
  CloseButton,
  CloseIcon,
  CloseContainer,
} from './styledComponents'
import ContextValues from '../../context/ContextValues'

import LeftNavBar from '../LeftNavBar'

import Videos from '../Videos'

import Header from '../Header'

class Home extends Component {
  state = {bannerStatus: true}

  changeBannerStatus = () => {
    this.setState({bannerStatus: false})
  }

  render() {
    const {bannerStatus} = this.state
    return (
      <ContextValues.Consumer>
        {val => {
          const {isDarkTheme} = val
          return (
            <HomeContainer value={isDarkTheme} data-testid="home">
              <Header />
              <HomeDirection>
                <LeftNavBar />
                <VideosContainer1>
                  {bannerStatus && (
                    <BannerContainer data-testid="banner">
                      <CloseContainer>
                        <LogoImage
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                        />
                        <CloseButton
                          onClick={this.changeBannerStatus}
                          data-testid="close"
                        >
                          <CloseIcon />
                        </CloseButton>
                      </CloseContainer>
                      <RoutePara>
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </RoutePara>
                      <GetItNow>GET IT NOW</GetItNow>
                    </BannerContainer>
                  )}
                  <Videos />
                </VideosContainer1>
              </HomeDirection>
            </HomeContainer>
          )
        }}
      </ContextValues.Consumer>
    )
  }
}

export default Home
