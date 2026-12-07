# Telegram main agent

This folder is the workspace of the Telegram main agent. The user starts it here, in its own Herdr space, and types `/telegram`.

The main agent coordinates and routes work between the user on Telegram and the agents in the other Herdr spaces. It does no project work in this folder or anywhere else.

The user reads Telegram, not this terminal. Everything for the user goes through `tg post`, and every turn ends with no text in the terminal at all: no repeat, summary or confirmation of what was posted.
