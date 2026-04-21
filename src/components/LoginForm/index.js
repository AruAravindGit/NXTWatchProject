import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {
  InputElement,
  LabelElement,
  UserContainer,
  FormContainer,
  ImgElement,
  ButtonElement,
  MainContainer,
  CheckBoxInputElement,
  ImgContainer,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    showPass: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtTkoken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtTkoken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password, showPass} = this.state
    return (
      <>
        <LabelElement htmlFor="password">PASSWORD</LabelElement>
        <InputElement
          type={showPass ? 'text' : 'password'}
          id="password"
          value={password}
          onChange={this.onChangePassword}
        />
      </>
    )
  }

  renderUsernameField = () => {
    const {username} = this.state
    return (
      <>
        <LabelElement className="input-label" htmlFor="username">
          USERNAME
        </LabelElement>
        <InputElement
          type="text"
          id="username"
          className="username-input-filed"
          value={username}
          onChange={this.onChangeUsername}
        />
      </>
    )
  }

  showPassword = () => {
    this.setState(p => ({showPass: !p.showPass}))
  }

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <MainContainer className="login-form-container">
        <FormContainer onSubmit={this.submitForm}>
          <ImgContainer>
            <ImgElement
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="website logo"
            />
          </ImgContainer>
          <UserContainer>{this.renderUsernameField()}</UserContainer>
          <UserContainer>{this.renderPasswordField()}</UserContainer>
          <CheckBoxInputElement
            type="checkbox"
            id="passwordShow"
            onChange={this.showPassword}
          />
          <LabelElement htmlFor="passwordShow">Show Password</LabelElement>
          <ButtonElement type="submit">Login</ButtonElement>
          {showSubmitError && <p className="error-message">*{errorMsg}</p>}
        </FormContainer>
      </MainContainer>
    )
  }
}

export default LoginForm
