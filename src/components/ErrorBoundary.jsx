import { Component } from 'react'
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed
      ? <p className="wrap section">Something went wrong. Please refresh the page.</p>
      : this.props.children
  }
}
