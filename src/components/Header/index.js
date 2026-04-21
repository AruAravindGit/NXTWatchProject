import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {
  NavBarElement,
  UnorderList,
  ListElement,
  LogoImage,
  ProfileImage,
  ClickButton,
  Logout,
  ThemeLogo,
  SunLogo,
} from './styledComponents'

import ContextValues from '../../context/ContextValues'
import './index.css'

const Header = props => (
  <ContextValues.Consumer>
    {val => {
      const {toggleTheme, isDarkTheme} = val

      const changeTheme = () => {
        toggleTheme(!isDarkTheme)
      }

      const logoutFun = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      const logoImage = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      return (
        <NavBarElement>
          <Link to="/">
            <LogoImage src={logoImage} alt="website logo" />
          </Link>
          <UnorderList>
            <ListElement>
              <ClickButton onClick={changeTheme} data-testid="theme">
                {isDarkTheme && <SunLogo />}
                {!isDarkTheme && <ThemeLogo />}
              </ClickButton>
            </ListElement>
            <ListElement>
              <ClickButton>
                <ProfileImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
              </ClickButton>
            </ListElement>
            <ListElement>
              <Popup
                modal
                trigger={<Logout value={isDarkTheme}>Logout</Logout>}
                className="popup-content"
              >
                {close => (
                  <>
                    <div>
                      <p>Are you sure, you want to logout?</p>
                    </div>
                    <button
                      type="button"
                      className="confirm-button"
                      onClick={() => close()}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="confirm-button"
                      onClick={logoutFun}
                    >
                      Confirm
                    </button>
                  </>
                )}
              </Popup>
            </ListElement>
          </UnorderList>
        </NavBarElement>
      )
    }}
  </ContextValues.Consumer>
)

export default withRouter(Header)
