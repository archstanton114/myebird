# Build the My eBird Map IPA (for TrollStore)

1. Copy these files into the root of the project (overwrite vite.config.js):
   - vite.config.js
   - capacitor.config.json
   - .github/workflows/build-ipa.yml
2. Delete .github/workflows/build_and_deploy.yml (it's for the author's website).
3. Create a new GitHub repo, push the project to it.
4. Mapbox: create a public token (pk.…) with NO URL restrictions (an app's origin is
   capacitor://localhost, which URL-restricted tokens reject).
5. Repo > Settings > Secrets and variables > Actions > New repository secret:
   name MAPBOX_TOKEN, value = your token.
6. Repo > Actions > "Build unsigned IPA (for TrollStore)" > Run workflow.
7. When it finishes, download the MyEbirdMap-ipa artifact (a zip containing MyEbirdMap.ipa).
8. Send MyEbirdMap.ipa to the iPhone, open it with TrollStore (Share > TrollStore), tap Install.
