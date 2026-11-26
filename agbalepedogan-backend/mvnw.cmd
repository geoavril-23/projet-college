@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF)
@REM Maven Wrapper startup batch script
@REM ----------------------------------------------------------------------------
@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET ___MVNW_INEFFECTIVE_CMD_LINE_OPTIONS=--debug -debug debug --no-transfer-progress -ntp
@SET ___MVNW_INEFFECTIVE_CMD_LINE_OPTIONS=%___MVNW_INEFFECTIVE_CMD_LINE_OPTIONS% -Djvmargs=
@SET __MVNW_CMD_LINE_ARGS=%*
@SET __MVNW_CMD_LINE_ARGS=%__MVNW_CMD_LINE_ARGS: =%

@SET __MVNW_DEFAULT_JAVA_EXEPATH=%JAVA_HOME%\bin\java.exe
@IF NOT "%JAVA_HOME%"=="" (
  @SET __MVNW_JAVA_EXEPATH=%__MVNW_DEFAULT_JAVA_EXEPATH%
) ELSE (
  @FOR /F "usebackq tokens=1*" %%A IN (`where java 2^>NUL`) DO (
    @IF NOT "%%A"=="" SET __MVNW_JAVA_EXEPATH=%%A
  )
)
@IF "%__MVNW_JAVA_EXEPATH%"=="" (
  @ECHO Error: JAVA_HOME not set and java not found in PATH
  @EXIT /B 1
)

@SET __MVNW_WRAPPER_JAR=%~dp0.mvn\wrapper\maven-wrapper.jar
@SET __MVNW_WRAPPER_PROPS=%~dp0.mvn\wrapper\maven-wrapper.properties

@IF NOT EXIST "%__MVNW_WRAPPER_JAR%" (
  @SET __MVNW_WRAPPER_URL=
  @FOR /F "usebackq tokens=1,2 delims==" %%A IN ("%__MVNW_WRAPPER_PROPS%") DO (
    @IF "%%A"=="wrapperUrl" SET __MVNW_WRAPPER_URL=%%B
  )
  @ECHO Downloading Maven Wrapper...
  @"%__MVNW_JAVA_EXEPATH%" -classpath "" org.apache.maven.wrapper.MavenWrapperDownloader "%__MVNW_WRAPPER_URL%" "%__MVNW_WRAPPER_JAR%" 2>NUL
  @IF ERRORLEVEL 1 (
    @powershell -Command "Invoke-WebRequest -Uri '%__MVNW_WRAPPER_URL%' -OutFile '%__MVNW_WRAPPER_JAR%'"
  )
)

@SET __MVNW_MAVEN_DIR=
@SET __MVNW_MAVEN_EXE=
@SET __MVNW_DISTRIBUTION_URL=
@FOR /F "usebackq tokens=1,2 delims==" %%A IN ("%__MVNW_WRAPPER_PROPS%") DO (
  @IF "%%A"=="distributionUrl" SET __MVNW_DISTRIBUTION_URL=%%B
)

@SET __MVNW_LOCAL_REPO=%USERPROFILE%\.m2\wrapper\dists
@IF NOT EXIST "%__MVNW_LOCAL_REPO%" MKDIR "%__MVNW_LOCAL_REPO%"

"%__MVNW_JAVA_EXEPATH%" ^
  -classpath "%__MVNW_WRAPPER_JAR%" ^
  "-Dmaven.multiModuleProjectDirectory=%~dp0" ^
  org.apache.maven.wrapper.MavenWrapperMain ^
  %*
