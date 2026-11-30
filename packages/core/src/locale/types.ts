import type { AgentEffort } from '../agent/types.ts';

export type Plural = { one: string; other: string };

export type Locale = {
  id: 'en' | 'fr-CA' | 'zh-TW' | 'zh-CN' | 'ja' | 'es';

  common: {
    cancel: string;
    save: string;
    saving: string;
    saved: string;
    discard: string;
    delete: string;
    rename: string;
    move: string;
    close: string;
    loading: string;
    loadFailed: string;
    failedToLoadSlide: string;
    home: string;
    add: string;
    done: string;
    tryAgain: string;
    undo: string;
    redo: string;
    selected: string;
  };

  notFound: {
    eyebrow: string;
    title: string;
  };

  home: {
    appTitle: string;
    draft: string;
    duplicate: string;
    themes: string;
    assets: string;
    folders: string;
    slides: string;
    menu: string;
    newFolder: string;
    folderName: string;
    updateAvailable: string;
    updatePackage: string;
    updatingPackage: string;
    updatePackageDone: string;
    updatePackageFailed: string;
    restartServer: string;
    restartingServer: string;
    restartServerFailed: string;
    changeIcon: string;
    iconEmojiTab: string;
    iconColorTab: string;
    folderActions: string;
    searchPlaceholder: string;
    clearSearch: string;
    sortLabel: string;
    sortByCreatedDesc: string;
    sortByCreatedAsc: string;
    sortByTitleAsc: string;
    sortByTitleDesc: string;
    noMatches: string;
    nothingMatchesPrefix: string;
    nothingMatchesSuffix: string;
    noSlidesYet: string;
    createSlideHintPrefix: string;
    createSlideHintSuffix: string;
    folderEmptyTitle: string;
    folderEmptyHint: string;
    slideActions: string;
    moveToFolder: string;
    renameDialogEyebrow: string;
    renameDialogTitle: string;
    renameDialogDescription: string;
    slideNamePlaceholder: string;
    moveDialogEyebrow: string;
    moveDialogTitle: string;
    moveDialogDescriptionPrefix: string;
    moveDialogDescriptionSuffix: string;
    deleteDialogEyebrow: string;
    deleteDialogTitle: string;
    deleteDialogDescriptionPrefix: string;
    deleteDialogDescriptionMid: string;
    deleteDialogDescriptionSuffix: string;
    /** template: "Created folder “{name}”" */
    toastFolderCreated: string;
    toastFolderCreateFailed: string;
    /** template: "Duplicated “{slide}” as {newSlide}" */
    toastSlideDuplicated: string;
    toastSlideDuplicateFailed: string;
    /** template: "Moved “{slide}” to {folder}" */
    toastSlideMoved: string;
    toastSlideMoveFailed: string;
    /** template: "Deleted folder “{name}”" */
    toastFolderDeleted: string;
    toastFolderDeleteFailed: string;
    toastFolderReorderFailed: string;
    pickIcon: string;
  };

  slide: {
    resizeSidePanel: string;
    home: string;
    backToHome: string;
    agentConnected: string;
    agentConnectedTooltip: string;
    agentDisconnected: string;
    agentDisconnectedTooltip: string;
    download: string;
    copyLink: string;
    moreActions: string;
    toastCopyLinkSuccess: string;
    toastCopyLinkFailed: string;
    exportAsHtml: string;
    exportAsPdf: string;
    exportAsImagePptx: string;
    exportAsPptx: string;
    pdfExportFailed: string;
    pptxExportFailed: string;
    imagePptxExportFailed: string;
    pdfExportSafariUnsupported: string;
    present: string;
    presentMenuAria: string;
    presentInWindow: string;
    presentFullscreen: string;
    presentPresenter: string;
    slidesTab: string;
    assetsTab: string;
    renameSlide: string;
    loadingEyebrow: string;
    loadingAssetsEyebrow: string;
    emptyEyebrow: string;
    nothingToShow: string;
    emptyHintMust: string;
    emptyHintSuffix: string;
  };

  presenter: {
    eyebrow: string;
    notLinked: string;
    nowShowing: string;
    upNext: string;
    lastSlide: string;
    endOfDeck: string;
    speakerNotes: string;
    notesTextSmaller: string;
    notesTextLarger: string;
    noNotesPrefix: string;
    noNotesSuffix: string;
    blackScreen: string;
    whiteScreen: string;
    prev: string;
    next: string;
    black: string;
    white: string;
    reset: string;
    resetTimer: string;
    currentTime: string;
    elapsed: string;
    jump: string;
    /** template: "Loading {slideId}…" */
    loadingSlide: string;
    loadingAssets: string;
    switchDeck: string;
    searchDecks: string;
    noDecksFound: string;
  };

  present: {
    prevSlideAria: string;
    nextSlideAria: string;
    overviewAria: string;
    blackoutAria: string;
    whiteoutAria: string;
    laserAria: string;
    presenterAria: string;
    enterFullscreenAria: string;
    exitFullscreenAria: string;
    helpAria: string;
    exitAria: string;
    elapsedTime: string;
    lastSlideHint: string;
    helpEyebrow: string;
    helpTitle: string;
    shortcutNext: string;
    shortcutPrev: string;
    shortcutFirstLast: string;
    shortcutJump: string;
    shortcutOverview: string;
    shortcutBlack: string;
    shortcutWhite: string;
    shortcutLaser: string;
    shortcutPresenter: string;
    shortcutToggleHelp: string;
    shortcutCloseExit: string;
    overviewDialogAria: string;
    overviewEyebrow: string;
    /** template: "Go to slide {n}" */
    overviewGoToAria: string;
    nowBadge: string;
    laserToolbar: string;
    laserColor: string;
    laserCustomColor: string;
    laserFreehand: string;
    laserLine: string;
    laserRectangle: string;
    laserEraser: string;
    laserClear: string;
    laserPersist: string;
    laserWidth: string;
  };

  inspector: {
    format: string;
    editMode: string;
    previewMode: string;
    closeFormatPanel: string;
    editText: string;
    emptySelectionTitle: string;
    emptySelectionHint: string;
    textSelectionHint: string;
    elementText: string;
    elementImage: string;
    elementShape: string;
    sourceSection: string;
    rotateHandle: string;
    resizeHandle: string;
    arrangeSection: string;
    selectionCount: string;
    positionLabel: string;
    positionX: string;
    positionY: string;
    widthLabel: string;
    heightLabel: string;
    rotationLabel: string;
    alignToLabel: string;
    alignToSelection: string;
    alignToSlide: string;
    alignLeft: string;
    alignCenter: string;
    alignRight: string;
    alignTop: string;
    alignMiddle: string;
    alignBottom: string;
    distributeLabel: string;
    distributeHorizontal: string;
    distributeVertical: string;
    layerLabel: string;
    bringToFront: string;
    bringForward: string;
    sendBackward: string;
    sendToBack: string;
    smartGuides: string;
    selectParent: string;
    visualEditorHint: string;
    sharedLayoutHint: string;
    inlineLayoutHint: string;
    layerLayoutHint: string;
    inspect: string;
    deselect: string;
    agentWatching: string;
    agentWatchingTooltip: string;
    agentNotWatching: string;
    agentNotWatchingTooltip: string;
    contentSection: string;
    typographySection: string;
    colorSection: string;
    textColor: string;
    backgroundColor: string;
    imageSection: string;
    quizSection: string;
    pollLanguage: string;
    quizColumns: string;
    fields: {
      questionSettings: string;
      settings: string;
      startLocked: string;
      showResults: string;
      scored: string;
      maxLength: string;
      min: string;
      max: string;
      minLabel: string;
      maxLabel: string;
      total: string;
      tolerance: string;
      unit: string;
      duration: string;
      skin: string;
      title: string;
      subtitle: string;
      autoStart: string;
      sound: string;
      timeZone: string;
      showDate: string;
      showSeconds: string;
      size: string;
      skins: Record<string, string>;
    };
    imagePlaceholderSection: string;
    elementTextPlaceholder: string;
    sizeLabel: string;
    weightLabel: string;
    weightLight: string;
    weightRegular: string;
    weightMedium: string;
    weightSemibold: string;
    weightBold: string;
    weightExtrabold: string;
    styleLabel: string;
    boldAria: string;
    italicAria: string;
    lineHeightLabel: string;
    trackingLabel: string;
    alignLabel: string;
    clearAria: string;
    replace: string;
    replaceImageDialogTitle: string;
    /** template: "Pick an asset from {path}." */
    replaceImageDescription: string;
    pickerLoading: string;
    pickerEmpty: string;
    placeholderHintLabel: string;
    crop: string;
    cropDialogTitle: string;
    cropDialogDescription: string;
    cropFitCover: string;
    cropFitContain: string;
    cropApply: string;
    commentMode: string;
    commentPlaceholder: string;
    commentPost: string;
    /** templates: "{count} unsaved change" / "{count} unsaved changes" */
    unsavedChanges: Plural;
    /** templates: "{count} comment" / "{count} comments" */
    commentsCount: Plural;
    /** template: "line {n}" */
    commentLineLabel: string;
    commentRegionLabel: string;
    commentEmptyHint: string;
    commentsApplyHintPrefix: string;
    commentsApplyHintSuffix: string;
    commentDeleteAria: string;
    /** Prefix for the toast shown when a comment edit fails to write to disk. */
    commentUpdateFailed: string;
    /** Prefix for the toast shown when a comment fails to write to disk. */
    commentAddFailed: string;
    commentRegionNoTarget: string;
    /** Prefix for the toast shown when one or more buffered edits fail to write to disk. */
    saveFailed: string;
    decreaseFontSize: string;
    increaseFontSize: string;
  };

  stylePanel: {
    designTokens: string;
    draftBadge: string;
    unsavedTitle: string;
    closePanelAria: string;
    colorsSection: string;
    typographySection: string;
    shapeSection: string;
    backgroundLabel: string;
    textLabel: string;
    accentLabel: string;
    displayFontLabel: string;
    bodyFontLabel: string;
    heroLabel: string;
    bodyLabel: string;
    radiusLabel: string;
    designToggle: string;
    designToggleTitle: string;
    fontPresetCustom: string;
    shuffleAria: string;
    shuffleTitle: string;
  };

  asset: {
    devOnlyMessage: string;
    sectionAria: string;
    eyebrow: string;
    scopeSlide: string;
    scopeGlobal: string;
    /** templates: "{count} file" / "{count} files" */
    fileCount: Plural;
    createdAt: string;
    modifiedAt: string;
    nameColumn: string;
    typeColumn: string;
    sizeColumn: string;
    statusColumn: string;
    sortAria: string;
    /** template: "Sort by {column}" */
    sortByColumn: string;
    sortAscending: string;
    sortDescending: string;
    assetSearchPlaceholder: string;
    clearAssetSearch: string;
    usageFilterAria: string;
    usageAll: string;
    usageUsed: string;
    usageUnused: string;
    typeFilterAria: string;
    typeAll: string;
    typeImage: string;
    typeFont: string;
    typeVideo: string;
    typeOther: string;
    gridViewAria: string;
    listViewAria: string;
    gridColumnsAria: string;
    /** template: "{count} columns" */
    gridColumnsValue: string;
    noMatchingAssets: string;
    noMatchingAssetsHint: string;
    clearFilters: string;
    searchLogos: string;
    searchFonts: string;
    upload: string;
    dropToUpload: string;
    loading: string;
    noAssetsYet: string;
    noAssetsHintPrefix: string;
    noAssetsHintSuffix: string;
    nameAlreadyExists: string;
    /** template: "Preview {name}" */
    previewAria: string;
    /** template: "Actions for {name}" */
    actionsAria: string;
    previewMenuItem: string;
    renameMenuItem: string;
    deleteMenuItem: string;
    conflictTitle: string;
    /** template: "{name} is already in the assets folder." */
    conflictDescription: string;
    conflictReplace: string;
    conflictRenameCopy: string;
    deleteAssetTitle: string;
    /** template: "Delete {name}? Imports referencing this file in the slide will break." */
    deleteAssetDescription: string;
    /** template: "{name} is used in {count} place across {slides} slide." (singular/plural via {count}/{slides}) */
    deleteAssetInUseDescription: string;
    deleteAssetInUseHint: string;
    deleteAndRevert: string;
    /** template: "Couldn't revert usage in {slideId}." */
    toastRevertFailed: string;
    /** template: "Deleted {name} and reverted {count} usage." */
    toastDeletedWithRevert: string;
    noPreview: string;
    importHintComment: string;
    importHintSemi: string;
    logoSearchTitle: string;
    logoSearchPoweredByPrefix: string;
    logoSearchPlaceholder: string;
    logoSearchErrorTitle: string;
    logoSearchErrorBody: string;
    /** template: 'No logos for "{query}"' */
    logoSearchNoResults: string;
    logoSearchEmpty: string;
    logoSearchEmptyHintPrefix: string;
    logoSearchEmptyHintSuffix: string;
    logoVariantLight: string;
    logoVariantDark: string;
    fontSearchTitle: string;
    fontSearchPoweredByPrefix: string;
    fontSearchPlaceholder: string;
    fontSearchPreviewPlaceholder: string;
    fontSearchErrorTitle: string;
    fontSearchErrorBody: string;
    /** template: 'No fonts for "{query}"' */
    fontSearchNoResults: string;
    fontSearchEmpty: string;
    fontSearchEmptyHintPrefix: string;
    fontSearchEmptyHintSuffix: string;
    fontWeightLabel: string;
    fontPreviewSample: string;
    /** template: "Upload failed ({status})" */
    toastUploadFailed: string;
    /** template: "Replaced {name}" */
    toastReplaced: string;
    /** template: "Uploaded as {name}" */
    toastUploadedAs: string;
    /** template: "Uploaded {name}" */
    toastUploaded: string;
    /** template: "Rename failed ({status})" */
    toastRenameFailed: string;
    /** template: "Renamed to {name}" */
    toastRenamed: string;
    /** template: "Delete failed ({status})" */
    toastDeleteFailed: string;
    /** template: "Deleted {name}" */
    toastDeleted: string;
    toastDownloadFailed: string;
    toastFontDownloadFailed: string;
    toastSearchFailed: string;
  };

  thumbnailRail: {
    pages: string;
    /** template: "Go to page {n}" */
    goToPageAria: string;
    duplicatePage: string;
    deletePage: string;
    /** template: "Page {n} actions" */
    pageActionsAria: string;
    /** template: "Duplicated page {n}" */
    toastDuplicated: string;
    /** template: "Deleted page {n}" */
    toastDeleted: string;
    toastDuplicateFailed: string;
    toastDeleteFailed: string;
    resizeRail: string;
    transitionIndicator: string;
    stepsIndicator: string;
    overviewAria: string;
    /** template: "Scroll up to current page {n}" */
    scrollUpToCurrentPage: string;
    /** template: "Scroll down to current page {n}" */
    scrollDownToCurrentPage: string;
  };

  pdfToast: {
    title: string;
    /** template: "Processing page {current} of {total}" */
    processing: string;
    printing: string;
    done: string;
  };

  pptxToast: {
    title: string;
    /** template: "Rendering page {current} of {total}" */
    processing: string;
    generating: string;
    done: string;
  };

  commandMenu: {
    trigger: string;
    triggerAria: string;
    triggerTooltip: string;
    placeholder: string;
    slidePlaceholder: string;
    empty: string;
    groupSlides: string;
    groupFolders: string;
    groupNavigation: string;
    groupPresent: string;
    groupDeck: string;
    groupExport: string;
    groupPages: string;
    groupAppearance: string;
    groupDeveloper: string;
    /** template: "Page {n}" */
    goToPage: string;
    overview: string;
    designPanel: string;
    backToSlides: string;
    /** template: "Theme: {name}" */
    themeItem: string;
    /** template: "Language: {name}" */
    languageItem: string;
    hintNavigate: string;
    hintSelect: string;
    hintClose: string;
  };

  themeToggle: {
    toggleAria: string;
    title: string;
    light: string;
    dark: string;
    system: string;
  };

  languageToggle: {
    toggleAria: string;
    title: string;
  };

  imagePlaceholder: {
    dropOverlay: string;
    uploading: string;
    uploadFailed: string;
  };

  notesDrawer: {
    toggle: string;
    /** template: "page {n}/{total}" */
    pageLabel: string;
    placeholder: string;
    statusSaving: string;
    statusSaved: string;
    /** template: "Save failed: {msg}" */
    statusError: string;
  };

  themes: {
    title: string;
    noThemesTitle: string;
    noThemesHintPrefix: string;
    noThemesHintSuffix: string;
    noDemoYet: string;
    noDemoHintPrefix: string;
    noDemoHintSuffix: string;
    backToGallery: string;
    /** template: "page {n}/{total}" */
    pageOf: string;
    nextPageAria: string;
    prevPageAria: string;
    /** template: "Open theme {name}" */
    openThemeAria: string;
    usedBy: string;
    usedByEmpty: string;
    expandPromptAria: string;
    collapsePromptAria: string;
  };

  tools: {
    menu: string;
    clock: string;
    timer: string;
    showClock: string;
    hideClock: string;
    showTimer: string;
    hideTimer: string;
    timerStart: string;
    timerPause: string;
    timerReset: string;
    timerMinutes: string;
    timesUp: string;
    changeStyle: string;
    close: string;
    soundOn: string;
    soundOff: string;
    shortcutClock: string;
    shortcutTimer: string;
    dragHandle: string;
    fullscreen: string;
    exitFullscreen: string;
  };

  live: {
    sessions: string;
    results: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    hostsOnlyTitle: string;
    hostsOnlyBody: string;
    hostSignIn: string;
    joinYourClass: string;
    signInToJoin: string;
    signInToSeeSessions: string;
    signIn: string;
    createAccount: string;
    yourName: string;
    email: string;
    password: string;
    noAccount: string;
    haveAccount: string;
    checkEmail: string;
    or: string;
    continueWithGoogle: string;
    /** template: "Use your {domains} address." */
    signUpDomainHint: string;
    joinSession: string;
    /** template: "Signed in as {name}" */
    signedInAs: string;
    enterCode: string;
    join: string;
    joining: string;
    signOut: string;
    leave: string;
    previous: string;
    next: string;
    couldNotLoadDeck: string;
    sessionUnavailable: string;
    useCodeFromHost: string;
    sessionNotFound: string;
    sessionEndedTag: string;
    /** template: "Score {correct}/{graded}" */
    score: string;
    thanksForAnswer: string;
    youChose: string;
    wordPlaceholder: string;
    sendWord: string;
    youWrote: string;
    wordsHeading: string;
    noAnswersYet: string;
    markCorrect: string;
    markIncorrect: string;
    clearMark: string;
    scored: string;
    notScored: string;
    scoredHint: string;
    collectingAnswers: string;
    submitSorting: string;
    submittedSorting: string;
    placedOf: string;
    sortingHint: string;
    dropHere: string;
    tileShrinks: string;
    back: string;
    seeBreakdown: string;
    numberPlaceholder: string;
    textPlaceholder: string;
    moveUp: string;
    moveDown: string;
    pointsLeft: string;
    morePoints: string;
    fewerPoints: string;
    statMean: string;
    statMedian: string;
    statRange: string;
    correctValue: string;
    correctOrder: string;
    avgPosition: string;
    responseCount: Plural;
    correct: string;
    notQuite: string;
    waitingForHostToOpen: string;
    answerPeriodEnded: string;
    clickToUnlock: string;
    locked: string;
    lock: string;
    unlock: string;
    lockQuestion: string;
    /** template: "Add {n} seconds" */
    addSeconds: string;
    stop: string;
    stopAnswering: string;
    /** template: "Answers are closed · {answered} of {total} responded" */
    answersClosed: string;
    showAnswers: string;
    showResults: string;
    resultsShown: string;
    toggleCorrect: string;
    stateLocked: string;
    stateOpen: string;
    stateEnded: string;
    noActiveHostSession: string;
    startFromPresentMenu: string;
    openPresenterView: string;
    openScreen: string;
    endSession: string;
    ended: string;
    sessionEnded: string;
    endDialogEyebrow: string;
    endDialogTitle: string;
    endDialogDescription: string;
    pause: string;
    resume: string;
    statusPaused: string;
    pausedTitle: string;
    pausedHostBody: string;
    pausedParticipantBody: string;
    yourSessions: string;
    rejoin: string;
    privateDeck: string;
    livePresenter: string;
    hostPaced: string;
    selfPaced: string;
    statusActive: string;
    statusEnded: string;
    students: string;
    /** template: "Active ({count})" */
    activeCount: string;
    /** template: "Inactive ({count})" */
    inactiveCount: string;
    classAverage: string;
    student: string;
    answer: string;
    result: string;
    waiting: string;
    inactive: string;
    welcome: string;
    lobbyPlaceholder: string;
    youreIn: string;
    selfPacedHint: string;
    waitingForHostToBegin: string;
    goToPrefix: string;
    goToSuffix: string;
    studentsInLobby: Plural;
    classResultsPlaceholder: string;
    yourScore: string;
    activeSessions: string;
    loadingSessions: string;
    noSessionsRunning: string;
    overview: string;
    loadingResults: string;
    noSessionsYet: string;
    studentCount: Plural;
    /** template: "avg {value}" */
    averageShort: string;
    tabSummary: string;
    tabByQuestion: string;
    tabByStudent: string;
    questions: string;
    answers: string;
    /** template: "{answered}/{total} answered" */
    answeredOf: string;
    /** template: "{value} correct" */
    percentCorrect: string;
    whoAnsweredWhat: string;
    answered: string;
    scoreColumn: string;
    inactiveTime: string;
    startHostPaced: string;
    startSelfPaced: string;
    switchToSelfPaced: string;
    switchToHostPaced: string;
    switchedToSelfPaced: string;
    switchedToHostPaced: string;
    missingKeysTitle: string;
    missingKeysBody: Plural;
    signInToStart: string;
    practiceSignIn: string;
    practiceNoKey: string;
    couldNotStart: string;
    errors: {
      question_closed: string;
      already_answered: string;
      session_not_active: string;
      session_paused: string;
      session_not_found: string;
      not_a_participant: string;
      host_only: string;
      unknown_option: string;
      invalid_answer: string;
      wrong_question_type: string;
      generic: string;
    };
  };

  agent: {
    title: string;
    beta: string;
    betaTitle: string;
    betaHint: string;
    open: string;
    openTitle: string;
    close: string;
    newSession: string;
    sessions: string;
    noSessions: string;
    deleteSession: string;
    historyThisDeck: string;
    historyOtherDecks: string;
    historyEmptyHint: string;
    sessionRunning: string;
    /** template: "Ask {provider} to create or edit slides…" */
    composerPlaceholder: string;
    send: string;
    stop: string;
    working: string;
    /** template: "Page {n}" */
    contextPage: string;
    contextSelection: string;
    /** plural, template: "{count} comments" */
    pendingComments: Plural;
    applyComments: string;
    /** template: "Apply with {provider}" */
    applyCommentsWith: string;
    createDeck: string;
    /** template: "Create a deck with {provider}" */
    createDeckWith: string;
    quickCreate: string;
    quickCreateHint: string;
    quickApply: string;
    quickApplyHint: string;
    quickTheme: string;
    quickThemeHint: string;
    quickEdit: string;
    quickEditHint: string;
    emptyTitle: string;
    emptyHint: string;
    questionSubmit: string;
    questionOther: string;
    questionOtherPlaceholder: string;
    questionCancelled: string;
    permissionTitle: string;
    allow: string;
    deny: string;
    allowed: string;
    denied: string;
    autoApprove: string;
    autoApproveHint: string;
    resultDone: string;
    resultStopped: string;
    /** template: "{seconds}s" */
    resultSeconds: string;
    errorEyebrow: string;
    statusLoading: string;
    disabled: string;
    connectTitle: string;
    connectDescription: string;
    connect: string;
    connecting: string;
    connected: string;
    /** template: "Adds {pkg} to this workspace with {pm}." */
    connectInstallHint: string;
    /** template: "CLI found · v{version}" */
    cliFound: string;
    cliFoundNoVersion: string;
    cliMissing: string;
    /** template: "Install the {name} CLI and sign in once; the panel reuses its login." */
    cliHint: string;
    needCliTitle: string;
    needCliDescription: string;
    checkAgain: string;
    retry: string;
    /** template: "{name} connected" */
    toastConnected: string;
    /** template: "Could not install {pkg}" */
    toastConnectFailed: string;
    manageConnections: string;
    backToChat: string;
    toastSendFailed: string;
    newDeckTitle: string;
    newDeckHint: string;
    newDeckPlaceholder: string;
    toastCreateDeckFailed: string;
    steps: Plural;
    questionSkip: string;
    copyMessage: string;
    copied: string;
    editMessage: string;
    cancelEdit: string;
    sendEdit: string;
    editHint: string;
    modelDefault: string;
    reasoning: string;
    effortAuto: string;
    efforts: Record<AgentEffort, string>;
    /** template: "{provider} is editing" */
    presenceEditing: string;
    presenceThinking: string;
    presenceWaiting: string;
  };
};
