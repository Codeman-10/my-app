module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest'
  },
  moduleNameMapper: {
    // mock CSS modules & styles so imports don't break in tests
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // (optional) if you import images/fonts, uncomment the next line and create __mocks__/fileMock.js
    // '\\.(gif|ttf|eot|svg|png|jpg|jpeg|webp)$': '<rootDir>/__mocks__/fileMock.js'
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
};
