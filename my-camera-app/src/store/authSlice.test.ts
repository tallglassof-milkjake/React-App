import authReducer, {login, logout} from './authSlice';

describe('authSlice', () => {
  it('should handle login and logout', () => {
    let state = authReducer(undefined, login());
    expect(state.isAuthenticated).toBe(true);
    state = authReducer(state, logout());
    expect(state.isAuthenticated).toBe(false);
  });
});
