# Troubleshooting Guide

## Common Issues and Solutions

---

## Build Issues

### Issue: `npm run build` fails with errors

**Solution**:

1. Check for TypeScript errors:
   ```bash
   npx tsc --noEmit
   ```
2. Ensure all imports have correct paths
3. Check for unused variables (remove them)
4. Verify all component props are typed correctly

---

### Issue: Build succeeds but has warnings

**Solution**:

1. Check ESLint output
2. Remove unused imports
3. Fix TypeScript strict mode issues
4. Check for console warnings

---

## Development Issues

### Issue: `npm run dev` doesn't start

**Solution**:

1. Check if port 5173 is in use:
   ```bash
   netstat -ano | findstr :5173  # Windows
   lsof -i :5173                 # Mac/Linux
   ```
2. Use different port:
   ```bash
   npm run dev -- --port 3000
   ```
3. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

### Issue: Changes not reflecting in browser

**Solution**:

1. Hard refresh browser: `Ctrl+Shift+R` or `Cmd+Shift+R`
2. Check browser console for errors (F12)
3. Restart dev server
4. Clear browser cache

---

### Issue: Module not found errors

**Solution**:

1. Check import paths (should be relative from current file)
2. Ensure file exists
3. Check file name casing
4. Restart dev server

---

## Component Issues

### Issue: Participant cards not displaying

**Solution**:

1. Check if mock data is being imported correctly
2. Verify ParticipantGrid is receiving participants array
3. Check for console errors
4. Ensure Tailwind CSS is loaded
5. Check grid column classes are applied

---

### Issue: Hover card appears off-screen

**Solution**:

1. Verify container detection works (closest '.rounded-3xl.border')
2. Check if grid container exists with correct class
3. Test in fullscreen vs 2-column layout
4. Verify z-index is high (z-50)
5. Check position classes (left-1/2, right-1/2)
6. Inspect element in browser DevTools

---

### Issue: Participant names truncated incorrectly

**Solution**:

1. Ensure parent div has `min-w-0` (for flex items)
2. Check `truncate` class is applied
3. Verify `max-w-full` is set
4. Use browser DevTools to inspect element
5. Check parent width constraints

---

## Speech Recognition Issues

### Issue: Speech recognition not working

**Causes & Solutions**:

1. **Browser not supported**
   - Use Chrome, Edge, or Safari
   - Firefox and other browsers not fully supported

2. **Microphone permission denied**
   - Check browser permission settings
   - Grant microphone access when prompted
   - Check System audio settings

3. **Speech context not initialized**
   - Verify `<SpeechProvider>` wraps app in App.tsx
   - Check if using `useSpeechRecognitionContext()` inside provider

4. **Transcript not updating**
   - Check browser console for errors
   - Verify speech is actually being captured
   - Try refreshing page

---

### Issue: Chat mic button not working

**Solution**:

1. Check if `useSpeechRecognitionContext()` is available
2. Verify ChatPanel has access to context
3. Test speech recognition first in meeting room
4. Check browser console for errors
5. Verify mic button has onClick handler

---

### Issue: Meeting transcribe not showing

**Solution**:

1. Verify MeetingRoom uses local `useSpeechRecognition` hook
2. Check transcribe button is displayed
3. Click "Start transcribe" to begin
4. Check browser console for errors
5. Verify Web Speech API is supported

---

### Issue: Two speech features interfering

**Solution**:

1. Ensure meeting uses independent hook: `useSpeechRecognition()`
2. Ensure chat uses context: `useSpeechRecognitionContext()`
3. Don't share state between them
4. Stop one before starting other
5. Check console for state conflicts

---

## Routing Issues

### Issue: Routes not working

**Solution**:

1. Check route definitions in `src/routes/index.tsx`
2. Verify `<RouterProvider>` is set up correctly in App.tsx
3. Check URL matches route pattern
4. Use `useNavigate()` for programmatic navigation
5. Check browser history

---

### Issue: Panel not appearing when tab clicked

**Solution**:

1. Verify nested route: `/room/:roomId/:panel`
2. Check tab click triggers correct route
3. Verify panel component exists at path
4. Check console for routing errors
5. Verify `MainLayout` renders route outlet

---

### Issue: Leave meeting not navigating back

**Solution**:

1. Check `useNavigate()` is imported
2. Verify navigation path: `navigate('/')`
3. Check button onClick handler calls navigate
4. Verify browser history is available
5. Check for JavaScript errors in console

---

## Styling Issues

### Issue: Tailwind classes not applying

**Solution**:

1. Check `tailwind.config.js` includes correct paths
2. Verify class names are valid Tailwind
3. Check for typos in class names
4. Restart dev server
5. Check browser DevTools for applied styles

---

### Issue: Responsive layout breaks at certain size

**Solution**:

1. Test responsive in browser DevTools
2. Check breakpoint classes (md:, lg:)
3. Verify flex/grid properties
4. Test overflow handling
5. Check padding/margin at breakpoints

---

### Issue: Text color not visible

**Solution**:

1. Check contrast ratio (should be 4.5:1 minimum)
2. Verify background and text color combination
3. Use DevTools color picker to check
4. Ensure correct Tailwind color applied
5. Check for color overrides in parent elements

---

## Performance Issues

### Issue: App feels slow

**Solution**:

1. Check browser console for errors
2. Use DevTools Performance tab
3. Check for unnecessary re-renders
4. Verify mock data not too large
5. Check for memory leaks

---

### Issue: Memory usage increasing

**Solution**:

1. Check for event listener leaks in hooks
2. Verify cleanup functions in useEffect
3. Check for circular references
4. Monitor in DevTools Memory tab
5. Restart dev server if needed

---

## Browser-Specific Issues

### Chrome/Edge Issues

- Speech recognition usually works well
- Check microphone permissions
- Check for security warnings

---

### Safari Issues

- Speech recognition supported but different behavior
- May need different error handling
- Check Safari feature support

---

### Firefox Issues

- Speech recognition NOT supported
- Use alternative or handle gracefully
- App works but speech features disabled

---

## TypeScript Issues

### Issue: Type errors on build

**Solution**:

1. Check `tsconfig.json` is correct
2. Ensure all types are imported
3. No missing type definitions
4. Verify component prop types
5. Check for any implicit 'any' types

---

### Issue: Type mismatch with props

**Solution**:

1. Check interface definition
2. Verify all required props passed
3. Check prop types match expected
4. Review type definitions in types/index.ts
5. Use TypeScript language server for hints

---

## Git/Version Control

### Issue: Merge conflicts

**Solution**:

1. Open conflicted file
2. Identify conflict markers
3. Keep desired version
4. Remove conflict markers
5. Test after resolving

---

## Clean Install

If experiencing persistent issues:

```bash
# Clean everything
rm -rf node_modules package-lock.json
rm -rf .vite dist

# Reinstall
npm install

# Clear cache
npm cache clean --force

# Try again
npm run dev
```

---

## Getting Help

1. Check documentation files in `docs/`
2. Review relevant source code
3. Check browser console (F12)
4. Search for similar issues
5. Reference git history for changes

---

## Reporting Issues

When reporting bugs, include:

1. Browser and version
2. Exact steps to reproduce
3. Expected vs actual behavior
4. Console errors
5. Screenshots if UI related
6. System information (OS, RAM, etc.)
