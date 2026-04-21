import {Component} from 'react'
import {
  MainRoutes,
  RoutePara,
  RoutesContainer,
  ListItem,
  LinkdinLogo,
  HomeIcon,
  UnorderedList,
  EachRoute,
  FacebookLogo,
  TwitterLogo,
  LinkElement,
  SaveIcon,
  TrendIcon,
  GameIcon,
} from './styledComponents'

import ContextValues from '../../context/ContextValues'

class LeftNavBar extends Component {
  render() {
    return (
      <ContextValues.Consumer>
        {val => {
          const {activeId, changeActiveId} = val
          const fun = id => {
            changeActiveId(id)
          }
          return (
            <MainRoutes>
              <UnorderedList>
                <LinkElement to="/">
                  <ListItem
                    isActive={activeId === 'home'}
                    onClick={() => fun('home')}
                  >
                    <HomeIcon isactive={activeId === 'home'} />
                    <RoutePara>Home</RoutePara>
                  </ListItem>
                </LinkElement>
                <LinkElement to="/trending">
                  <ListItem
                    isActive={activeId === 'trending'}
                    onClick={() => fun('trending')}
                  >
                    <TrendIcon isactive={activeId === 'trending'} />
                    <RoutePara>Trending</RoutePara>
                  </ListItem>
                </LinkElement>
                <LinkElement to="/gaming">
                  <ListItem
                    isActive={activeId === 'gaming'}
                    onClick={() => fun('gaming')}
                  >
                    <GameIcon isactive={activeId === 'gaming'} />
                    <RoutePara>Gaming</RoutePara>
                  </ListItem>
                </LinkElement>
                <LinkElement to="/saved-videos">
                  <ListItem
                    isActive={activeId === 'saved'}
                    onClick={() => fun('saved')}
                  >
                    <SaveIcon isactive={activeId === 'saved'} />
                    <RoutePara>Saved videos</RoutePara>
                  </ListItem>
                </LinkElement>
              </UnorderedList>
              <RoutesContainer>
                <EachRoute>
                  <RoutePara>Contact Us</RoutePara>
                </EachRoute>
                <EachRoute>
                  <FacebookLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <TwitterLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                  />
                  <LinkdinLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </EachRoute>
                <EachRoute>
                  <RoutePara>
                    Enjoy! Now to see your channels and recommendations!
                  </RoutePara>
                </EachRoute>
              </RoutesContainer>
            </MainRoutes>
          )
        }}
      </ContextValues.Consumer>
    )
  }
}
export default LeftNavBar
