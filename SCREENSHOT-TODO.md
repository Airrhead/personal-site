# Deferred: retirement project screenshot

User requested postponing this work. Capture the actual local project, not the supplied screenshot. Keep the existing static thumbnail until a new screenshot has been reviewed.

Source: `/Users/fyy/Documents/GitHub/retirement-delay`

Start a local preview when resuming:

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory /Users/fyy/Documents/GitHub/retirement-delay
```

In Playwright, open `http://127.0.0.1:8766`, locate the interactive street scene, hover a character, wait for its tooltip, then capture the scene element:

```python
scene.screenshot(path="/Users/fyy/Documents/GitHub/personal-site/images/delay-interaction.png")
```

Select `scene` from the rendered page when resuming; check the tooltip is readable at the homepage thumbnail size before adding it to the site.
