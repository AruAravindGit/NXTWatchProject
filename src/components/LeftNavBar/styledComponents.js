import {Link} from 'react-router-dom'
import styled from 'styled-components'
import {IoHomeSharp} from 'react-icons/io5'
import {FaRegHandshake} from 'react-icons/fa'
import {RiPlayListAddFill} from 'react-icons/ri'
import {AiFillFire} from 'react-icons/ai'

export const LinkElement = styled(Link)`
  text-decoration: none;
  color: black;
`

export const EachRoute = styled.div`
  display: flex;
  flex-direction: row;
  padding-left: 10px;
  margin-bottom: 10px;
`

export const HomeIcon = styled(IoHomeSharp)`
  margin-right: 10px;
  margin-top: 3px;
  color: ${props => (props.isactive ? 'red' : '#616e7c')};
`

export const RoutePara = styled.p`
  margin: 0px;
`

export const FacebookLogo = styled.img`
  margin-right: 20px;
  height: 35px;
  width: 35px;
`
export const TwitterLogo = styled.img`
  margin-right: 20px;
  height: 35px;
  width: 35px;
`

export const LinkdinLogo = styled.img`
  margin-right: 20px;
  height: 35px;
  width: 35px;
`
export const MainRoutes = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  height: 100vh;
  width: 230px;
  margin-right: 20px;
`
export const RoutesContainer = styled.div``

export const UnorderedList = styled.ul`
  margin-left: 0px;
  padding-left: 0px;
`

export const ListItem = styled.li`
  display: flex;
  flex-direction: row;
  padding: 10px;
  margin-bottom: 10px;
  background-color: ${props => (props.isActive ? '#cbd5e1' : '#ffffff')};
`

export const SaveIcon = styled(RiPlayListAddFill)`
  margin-right: 10px;
  margin-top: 3px;
  color: ${props => (props.isactive ? 'red' : '#616e7c')};
`

export const TrendIcon = styled(AiFillFire)`
  margin-right: 10px;
  margin-top: 3px;
  color: ${props => (props.isactive ? 'red' : '#616e7c')};
`
export const GameIcon = styled(FaRegHandshake)`
  margin-right: 10px;
  margin-top: 3px;
  color: ${props => (props.isactive ? 'red' : '#616e7c')};
`
