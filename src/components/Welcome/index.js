// Write your code here
// Write your code here
import {Component} from 'react'
import './index.css'

class Welcome extends Component {
  state = {isSubscribed: false}

  onToggleSubscribe = () => {
    this.setState(prevState => ({
      isSubscribed: !prevState.isSubscribed,
    }))
  }

  render() {
    const {isSubscribed} = this.state
    const buttonText = isSubscribed ? 'Subscribed' : 'Subscribe'

    return (
      <div className="container">
        <h1>Welcome</h1>
        <p>Thank you! Happy Learning </p>
        <button type="button" onClick={this.onToggleSubscribe}>
          {buttonText}
        </button>
      </div>
    )
  }
}

export default Welcome
