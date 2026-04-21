import styled from 'styled-components'
import {IoIosMoon} from 'react-icons/io'
import {FiSun} from 'react-icons/fi'

export const NavBarElement = styled.nav`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 20px;
`
export const UnorderList = styled.ul`
  display: flex;
  flex-direction: row;
`
export const ListElement = styled.li`
  margin-right: 10px;
  list-style-type: none;
`
export const LogoImage = styled.img`
  height: 25px;
  width: 100px;
  margin-top: 10px;
`
export const Logout = styled.button`
  border: 1px solid;
  border-radius: 3px;
  border-color: ${props => (props.value ? '#ffffff' : 'blue')}
  height: 25px;
  width: 100px;
  color: ${props => (props.value ? '#ffffff' : 'black')}
  background-color: transparent;
`

export const ProfileImage = styled.img`
  height: 25px;
  width: 25px;
`

export const ClickButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  cursor: pointer;
`
export const ThemeLogo = styled(IoIosMoon)`
  height: 30px;
  width: 30px;
`

export const SunLogo = styled(FiSun)`
  height: 30px;
  width: 30px;
  color: #ffffff;
`
